import React from 'react';
import { fireEvent, waitFor } from '@testing-library/react-native';
import { renderWithProviders } from '../utils/test-utils';
import SearchScreen from '../../app/(tabs)/search';

jest.mock('../../lib/api', () => ({
  searchItems: jest.fn()
}));

import { searchItems } from '../../lib/api';

describe('Search screen', () => {
  beforeEach(() => {
    (searchItems as jest.Mock).mockClear();
  });

  it('performs a search and displays results', async () => {
    (searchItems as jest.Mock).mockResolvedValue([{ id: '10', title: 'Result 10' }]);

    const { getByPlaceholderText, getByText } = renderWithProviders(<SearchScreen />);
    const input = getByPlaceholderText(/search/i);

    fireEvent.changeText(input, 'query');

    // Assuming the component leverages debouncing, wait for API to be called
    await waitFor(() => expect(searchItems).toHaveBeenCalledWith('query'));

    await waitFor(() => {
      expect(getByText('Result 10')).toBeTruthy();
    });
  });

  it('shows no results state', async () => {
    (searchItems as jest.Mock).mockResolvedValue([]);
    const { getByPlaceholderText, getByText } = renderWithProviders(<SearchScreen />);
    const input = getByPlaceholderText(/search/i);

    fireEvent.changeText(input, 'nothing');

    await waitFor(() => expect(searchItems).toHaveBeenCalledWith('nothing'));

    await waitFor(() => {
      expect(getByText(/no results/i)).toBeTruthy();
    });
  });
});
