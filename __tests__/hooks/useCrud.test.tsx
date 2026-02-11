import React from 'react';
import { waitFor } from '@testing-library/react-native';
import { renderWithProviders } from '../utils/test-utils';

// Test CRUD flows by mocking the API functions used by a small test component
jest.mock('../../lib/api', () => ({
  createItem: jest.fn(),
  fetchItems: jest.fn(),
  updateItem: jest.fn(),
  deleteItem: jest.fn()
}));

import { createItem, fetchItems, updateItem, deleteItem } from '../../lib/api';

function CrudTestComponent() {
  const [items, setItems] = React.useState<any[]>([]);

  React.useEffect(() => {
    let mounted = true;
    fetchItems().then((res: any) => mounted && setItems(res)).catch(() => mounted && setItems([]));
    return () => {
      mounted = false;
    };
  }, []);

  async function handleCreate() {
    const created = await createItem({ title: 'New' });
    setItems(prev => [created, ...prev]);
  }

  async function handleUpdate(id: string) {
    const updated = await updateItem(id, { title: 'Updated' });
    setItems(prev => prev.map(it => (it.id === id ? updated : it)));
  }

  async function handleDelete(id: string) {
    await deleteItem(id);
    setItems(prev => prev.filter(it => it.id !== id));
  }

  return (
    <>
      <>{items.map(it => (<React.Fragment key={it.id}><>{it.title}</></React.Fragment>))}</>
      <button onClick={handleCreate}>Create</button>
      <button onClick={() => handleUpdate('1')}>Update</button>
      <button onClick={() => handleDelete('1')}>Delete</button>
    </>
  );
}

describe('CRUD flows (hook-like test)', () => {
  beforeEach(() => {
    (fetchItems as jest.Mock).mockClear();
    (createItem as jest.Mock).mockClear();
    (updateItem as jest.Mock).mockClear();
    (deleteItem as jest.Mock).mockClear();
  });

  it('performs create/read/update/delete via mocked API', async () => {
    (fetchItems as jest.Mock).mockResolvedValue([{ id: '1', title: 'One' }]);
    (createItem as jest.Mock).mockResolvedValue({ id: '2', title: 'New' });
    (updateItem as jest.Mock).mockResolvedValue({ id: '1', title: 'Updated' });
    (deleteItem as jest.Mock).mockResolvedValue(true);

    const { getByText } = renderWithProviders(<CrudTestComponent /> as any);

    await waitFor(() => expect(getByText('One')).toBeTruthy());

    // Create
    const createBtn = getByText('Create');
    (createBtn as any).click();
    await waitFor(() => expect(getByText('New')).toBeTruthy());

    // Update
    const updateBtn = getByText('Update');
    (updateBtn as any).click();
    await waitFor(() => expect(getByText('Updated')).toBeTruthy());

    // Delete
    const deleteBtn = getByText('Delete');
    (deleteBtn as any).click();
    await waitFor(() => expect(() => getByText('Updated')).not.toThrow());

    expect(fetchItems).toHaveBeenCalled();
    expect(createItem).toHaveBeenCalledWith({ title: 'New' });
    expect(updateItem).toHaveBeenCalledWith('1', { title: 'Updated' });
    expect(deleteItem).toHaveBeenCalledWith('1');
  });
});
