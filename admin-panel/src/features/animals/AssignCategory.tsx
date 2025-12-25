import { useEffect, useState } from 'react';
import { api } from '../../api/axios';
import { Category } from '../categories/categories.types';
import { toast } from 'react-toastify';

interface Props {
  animalId: number;
}

export const AssignCategory = ({ animalId }: Props) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | ''>('');

  useEffect(() => {
    api.get<Category[]>('/categories').then(res => setCategories(res.data));
  }, []);

  const assignHandler = async () => {
    if (!selectedCategory) return;

    try {
      await api.post('/animals-with-categories', {
        animal_id: animalId,
        category_id: selectedCategory,
      });
      toast.success('Category assigned');
    } catch {
      toast.error('Assignment failed');
    }
  };

  return (
    <div>
      <select
        value={selectedCategory}
        onChange={e => setSelectedCategory(+e.target.value)}
      >
        <option value="">Select category</option>
        {categories.map(cat => (
          <option key={cat.id} value={cat.id}>
            {cat.title}
          </option>
        ))}
      </select>
      <button onClick={assignHandler}>Assign</button>
    </div>
  );
};
