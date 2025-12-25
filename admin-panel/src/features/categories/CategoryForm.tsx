import { useState } from 'react';
import { api } from '../../api/axios';
import { Category } from './categories.types';
import { toast } from 'react-toastify';

interface Props {
  onSuccess: () => void;
  initialData?: Category;
}

export const CategoryForm = ({ onSuccess, initialData }: Props) => {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(
    initialData?.description || ''
  );

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (initialData) {
        await api.put(`/categories/${initialData.id}`, { title, description });
        toast.success('Category updated');
      } else {
        await api.post('/categories', { title, description });
        toast.success('Category created');
      }
      onSuccess();
    } catch {
      toast.error('Error');
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
      <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
      <button type="submit">{initialData ? 'Update' : 'Create'}</button>
    </form>
  );
};
