import { useEffect, useState } from 'react';
import { api } from '../../api/axios';
import { Category } from './categories.types';
import { CategoryForm } from './CategoryForm';
import { toast } from 'react-toastify';

export const CategoriesPage = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const fetchCategories = async () => {
    const res = await api.get<Category[]>('/categories');
    setCategories(res.data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const deleteCategory = async (id: number) => {
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Category deleted');
      fetchCategories();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div>
      <h1>Categories</h1>

      <CategoryForm
        initialData={editingCategory ?? undefined}
        onSuccess={() => {
          setEditingCategory(null);
          fetchCategories();
        }}
      />

      {categories.map(cat => (
        <div key={cat.id}>
          <h3>{cat.title}</h3>
          <button onClick={() => setEditingCategory(cat)}>Edit</button>
          <button onClick={() => deleteCategory(cat.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};
