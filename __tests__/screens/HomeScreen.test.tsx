import React from 'react';
import { waitFor } from '@testing-library/react-native';
import { renderWithProviders } from '../utils/test-utils';
import HomeScreen from '../../app/(tabs)/index';

// Mock the api module used by the screen
jest.mock('../../lib/api', () => ({
  fetchItems: jest.fn()
}));

import { fetchItems } from '../../lib/api';

describe('Home screen', () => {
  beforeEach(() => {
    (fetchItems as jest.Mock).mockClear();
  });

  it('renders loading and then a list of items from API', async () => {
    (fetchItems as jest.Mock).mockResolvedValue([
      { id: '1', title: 'First item' },
      { id: '2', title: 'Second item' }
    ]);

    const { getByText, queryByText } = renderWithProviders(<HomeScreen />);

    // Optional loading state
    expect(queryByText('First item')).toBeNull();

    await waitFor(() => {
      expect(getByText('First item')).toBeTruthy();
      expect(getByText('Second item')).toBeTruthy();
    });

    expect(fetchItems).toHaveBeenCalled();
  });

  it('handles API error gracefully', async () => {
    (fetchItems as jest.Mock).mockRejectedValue(new Error('Network error'));

    const { getByText } = renderWithProviders(<HomeScreen />);

    await waitFor(() => {
      // Depending on implementation, the screen might show an error or fallback text
      // We'll check for a generic 'Error' or 'No items' fallback
      expect(getByText(/error|no items|something went wrong/i)).toBeTruthy();
    });

    expect(fetchItems).toHaveBeenCalled();
  });
});
