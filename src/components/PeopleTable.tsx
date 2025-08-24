import React from 'react';
import { DataGrid, GridColDef, GridActionsCellItem } from '@mui/x-data-grid';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { Person } from '../types';

interface PeopleTableProps {
  people: Person[];
  onEdit: (person: Person) => void;
  onDelete: (id: number) => void;
}

const PeopleTable: React.FC<PeopleTableProps> = ({ people, onEdit, onDelete }) => {
  const columns: GridColDef[] = [
    { field: 'name', headerName: 'Name', width: 200 },
    { field: 'dateOfBirth', headerName: 'Date of Birth', width: 150 },
    { field: 'age', headerName: 'Age', type: 'number', width: 100 },
    { field: 'address', headerName: 'Address', width: 300 },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 120,
      getActions: (params: any) => [
        <GridActionsCellItem
          icon={<EditIcon />}
          label="Edit"
          onClick={() => onEdit(params.row)}
        />,
        <GridActionsCellItem
          icon={<DeleteIcon />}
          label="Delete"
          onClick={() => onDelete(params.row.id)}
        />,
      ],
    },
  ];

  return (
    <DataGrid
      rows={people}
      columns={columns}
      pageSizeOptions={[5, 10, 25]}
      disableRowSelectionOnClick
      sx={{ '& .MuiDataGrid-cell:hover': { color: 'primary.main' } }}
      autoHeight
    />
  );
};

export default PeopleTable;
