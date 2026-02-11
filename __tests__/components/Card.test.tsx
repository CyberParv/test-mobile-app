import React from 'react';
import { renderWithProviders } from '../utils/test-utils';
import Card from '../../components/ui/Card';

describe('Card component', () => {
  it('renders children and title', () => {
    const { getByText } = renderWithProviders(
      <Card title="Test Card">
        <TextInCard />
      </Card>
    );

    // TextInCard is defined below to avoid importing Text from react-native at top-level
    function TextInCard() {
      return <>{/* Using fragment of text */} <>{'Inner content'}</>;</>
    }

    expect(getByText('Test Card')).toBeTruthy();
    expect(getByText('Inner content')).toBeTruthy();
  });
});
