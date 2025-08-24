import { Person } from '../types';

export function getNewPersonId(people: Person[]): number {
  return Math.max(...people.map((p: Person) => p.id), 0) + 1;
}
