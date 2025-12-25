import { useState } from 'react';
import styled from 'styled-components';
import { api } from '../../api/axios';
import { Animal } from './animals.types';
import { toast } from 'react-toastify';

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
`;

interface Props {
  onSuccess: () => void;
  initialData?: Animal;
}

export const AnimalForm = ({ onSuccess, initialData }: Props) => {
  const [name, setName] = useState(initialData?.name || '');
  const [price, setPrice] = useState(initialData?.price || 0);
  const [description, setDescription] = useState(
    initialData?.description || ''
  );
  const [isPopular, setIsPopular] = useState(
    initialData?.isPopular || false
  );
  const [isStock, setIsStock] = useState(
    initialData?.isStock ?? true
  );

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (initialData) {
        await api.put(`/animals/${initialData.id}`, {
          name,
          price,
          description,
          isPopular,
          isStock,
        });
        toast.success('Animal updated');
      } else {
        await api.post('/animals', {
          name,
          price,
          description,
          isPopular,
          isStock,
        });
        toast.success('Animal created');
      }
      onSuccess();
    } catch {
      toast.error('Something went wrong');
    }
  };

  return (
    <Form onSubmit={submitHandler}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
      <input type="number" value={price} onChange={e => setPrice(+e.target.value)} placeholder="Price" />
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />

      <label>
        <input type="checkbox" checked={isPopular} onChange={e => setIsPopular(e.target.checked)} />
        Popular
      </label>

      <label>
        <input type="checkbox" checked={isStock} onChange={e => setIsStock(e.target.checked)} />
        In Stock
      </label>

      <button type="submit">
        {initialData ? 'Update' : 'Create'}
      </button>
    </Form>
  );
};
