import React, { useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
} from '@mui/material';
import { DataGrid, GridColDef, GridActionsCellItem } from '@mui/x-data-grid';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { Person } from './types';

function App() {
  const [people, setPeople] = useState<Person[]>([
    {
      id: 1,
      name: 'John Doe',
      dateOfBirth: '1990-05-15',
      age: 33,
      address: '123 Main St, New York, NY'
    },
    {
      id: 2,
      name: 'Jane Smith',
      dateOfBirth: '1985-08-22',
      age: 38,
      address: '456 Oak Ave, Los Angeles, CA'
    },
    {
      id: 3,
      name: 'Bob Johnson',
      dateOfBirth: '1992-12-03',
      age: 31,
      address: '789 Pine Rd, Chicago, IL'
    }
  ]);
  
  const [open, setOpen] = useState(false);
  const [editingPerson, setEditingPerson] = useState<Person | null>(null);
  const [formData, setFormData] = useState<Omit<Person, 'id'>>({
    name: '',
    dateOfBirth: '',
    age: 0,
    address: ''
  });

  const handleAddClick = () => {
    setEditingPerson(null);
    setFormData({ name: '', dateOfBirth: '', age: 0, address: '' });
    setOpen(true);
  };

  const handleEditClick = (person: Person) => {
    setEditingPerson(person);
    setFormData({
      name: person.name,
      dateOfBirth: person.dateOfBirth,
      age: person.age,
      address: person.address
    });
    setOpen(true);
  };

  const handleDeleteClick = (id: number) => {
    setPeople(people.filter(person => person.id !== id));
  };

  const handleSave = () => {
    if (editingPerson) {
      setPeople(people.map(person => 
        person.id === editingPerson.id 
          ? { ...person, ...formData }
          : person
      ));
    } else {
      const newId = Math.max(...people.map(p => p.id), 0) + 1;
      setPeople([...people, { id: newId, ...formData }]);
    }
    setOpen(false);
    setFormData({ name: '', dateOfBirth: '', age: 0, address: '' });
  };

  const handleClose = () => {
    setOpen(false);
    setFormData({ name: '', dateOfBirth: '', age: 0, address: '' });
  };

  const handleInputChange = (field: keyof Omit<Person, 'id'>) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === 'age' ? parseInt(event.target.value) || 0 : event.target.value;
    setFormData({ ...formData, [field]: value });
  };

  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: 'Name',
      width: 200,
      editable: false,
    },
    {
      field: 'dateOfBirth',
      headerName: 'Date of Birth',
      width: 150,
      editable: false,
    },
    {
      field: 'age',
      headerName: 'Age',
      type: 'number',
      width: 100,
      editable: false,
    },
    {
      field: 'address',
      headerName: 'Address',
      width: 300,
      editable: false,
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 120,
      getActions: (params) => [
        <GridActionsCellItem
          key="edit"
          icon={<EditIcon />}
          label="Edit"
          onClick={() => handleEditClick(params.row)}
        />,
        <GridActionsCellItem
          key="delete"
          icon={<DeleteIcon />}
          label="Delete"
          onClick={() => handleDeleteClick(params.row.id)}
        />,
      ],
    },
  ];

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        People Management System
      </Typography>
      
      <Box sx={{ marginBottom: 2 }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddClick}
        >
          Add Person
        </Button>
      </Box>

      <Box sx={{ height: 400, width: '100%' }}>
        <DataGrid
          rows={people}
          columns={columns}
          pageSizeOptions={[5, 10, 25]}
          disableRowSelectionOnClick
          sx={{
            '& .MuiDataGrid-cell:hover': {
              color: 'primary.main',
            },
          }}
        />
      </Box>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingPerson ? 'Edit Person' : 'Add New Person'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField
              label="Name"
              value={formData.name}
              onChange={handleInputChange('name')}
              fullWidth
              required
            />
            <TextField
              label="Date of Birth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleInputChange('dateOfBirth')}
              fullWidth
              required
              InputLabelProps={{
                shrink: true,
              }}
            />
            <TextField
              label="Age"
              type="number"
              value={formData.age}
              onChange={handleInputChange('age')}
              fullWidth
              required
            />
            <TextField
              label="Address"
              value={formData.address}
              onChange={handleInputChange('address')}
              fullWidth
              required
              multiline
              rows={2}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button 
            onClick={handleSave} 
            variant="contained"
            disabled={!formData.name || !formData.dateOfBirth || !formData.address}
          >
            {editingPerson ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default App;