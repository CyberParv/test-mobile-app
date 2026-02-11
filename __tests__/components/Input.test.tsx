import React from 'react';
import { fireEvent } from '@testing-library/react-native';
import { renderWithProviders } from '../utils/test-utils';
import Input from '../../components/ui/Input';

describe('Input component', () => {
  it('renders placeholder and updates text', () => {
    const onChangeText = jest.fn();
    const { getByPlaceholderText } = renderWithProviders(
      <Input placeholder="Enter name" value="" onChangeText={onChangeText} />
    );

    const input = getByPlaceholderText('Enter name');
    expect(input).toBeTruthy();

    fireEvent.changeText(input, 'Alice');
    expect(onChangeText).toHaveBeenCalledWith('Alice');
  });
});
