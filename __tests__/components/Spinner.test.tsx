import React from 'react';
import { renderWithProviders } from '../utils/test-utils';
import Spinner from '../../components/ui/Spinner';

describe('Spinner component', () => {
  it('renders the spinner', () => {
    const { getByTestId } = renderWithProviders(<Spinner testID="loading-spinner" />);
    const spinner = getByTestId('loading-spinner');
    expect(spinner).toBeTruthy();
  });
});
