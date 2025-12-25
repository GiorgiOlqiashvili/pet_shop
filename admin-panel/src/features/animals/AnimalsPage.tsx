import { useEffect, useState } from 'react';
import { api } from '../../api/axios';
import { Animal } from './animals.types';
import { AnimalForm } from './AnimalForm';
import { AssignCategory } from './AssignCategory';
import { toast } from 'react-toastify';

export const AnimalsPage = () => {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [editingAnimal, setEditingAnimal] = useState<Animal | null>(null);

  const fetchAnimals = async () => {
    const res = await api.get<Animal[]>('/animals');
    setAnimals(res.data);
  };

  useEffect(() => {
    fetchAnimals();
  }, []);

  const deleteAnimal = async (id: number) => {
    try {
      await api.delete(`/animals/${id}`);
      toast.success('Animal deleted');
      fetchAnimals();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div>
      <h1>Animals</h1>

      {/* CREATE / EDIT FORM */}
      <AnimalForm
        initialData={editingAnimal ?? undefined}
        onSuccess={() => {
          setEditingAnimal(null);
          fetchAnimals();
        }}
      />

      {/* ANIMALS LIST */}
      {animals.map(animal => (
        <div
          key={animal.id}
          style={{
            border: '1px solid #ccc',
            padding: '12px',
            marginBottom: '12px',
          }}
        >
          <h3>{animal.name}</h3>
          <p>{animal.description}</p>
          <p>Price: ${animal.price}</p>

          <button onClick={() => setEditingAnimal(animal)}>Edit</button>
          <button onClick={() => deleteAnimal(animal.id)}>Delete</button>

          {/* CATEGORY ASSIGNMENT */}
          <div style={{ marginTop: '10px' }}>
            <AssignCategory animalId={animal.id} />
          </div>
        </div>
      ))}
    </div>
  );
};
