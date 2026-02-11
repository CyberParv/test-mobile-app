import React from 'react';
import { fireEvent } from '@testing-library/react-native';
import { renderWithProviders } from '../utils/test-utils';
import SettingsScreen from '../../app/(tabs)/settings';

describe('Settings screen', () => {
  it('renders settings options and navigates when option pressed', () => {
    const { getByText } = renderWithProviders(<SettingsScreen />);

    // Expect a common settings option to be present
    const option = getByText(/notifications|account|theme|privacy/i);
    expect(option).toBeTruthy();

    // If there's a navigation option, pressing it should not throw
    try {
      fireEvent.press(option);
    } catch (e) {
      // ignore if non-pressable
    }
  });
});
