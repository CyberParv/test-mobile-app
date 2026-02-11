import React from 'react';
import { fireEvent } from '@testing-library/react-native';
import { renderWithProviders } from '../utils/test-utils';
import Button from '../../components/ui/Button';

describe('Button component', () => {
  it('renders label and responds to press', () => {
    const onPress = jest.fn();
    const { getByText } = renderWithProviders(<Button label="Click me" onPress={onPress} />);

    const button = getByText('Click me');
    expect(button).toBeTruthy();

    fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('renders accessibility props', () => {
    const { getByA11yRole } = renderWithProviders(<Button label="Submit" onPress={() => {}} accessibilityLabel="submit-button" />);
    const btn = getByA11yRole('button');
    expect(btn.props.accessibilityLabel).toBe('submit-button');
  });
});
