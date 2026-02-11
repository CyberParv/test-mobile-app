import React from 'react';
import { renderWithProviders } from '../utils/test-utils';

// This test verifies the presence of authentication context (mocked in test utils) and basic hook behaviour
import ProfileScreen from '../../app/(tabs)/profile';

describe('useAuth hook (via Profile screen)', () => {
  it('provides user from context', () => {
    const user = { id: '123', name: 'HookUser' };
    const { getByText } = renderWithProviders(<ProfileScreen />, { initialAuthUser: user });

    // Verify that the Profile screen consumes the auth context and renders the user's name
    expect(getByText('HookUser')).toBeTruthy();
  });
});
