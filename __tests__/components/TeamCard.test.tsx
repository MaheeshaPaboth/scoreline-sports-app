import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { TeamCard } from '../../src/features/sports/components/TeamCard';
import { SportsTeam } from '../../src/shared/services/storage';

describe('TeamCard Component', () => {
  const mockTeam: SportsTeam = {
    idTeam: '133602',
    strTeam: 'Chelsea',
    strLeague: 'English Premier League',
    strStadium: 'Stamford Bridge',
    strCountry: 'England',
    strBadge: 'https://example.com/badge.png',
    strDescriptionEN: 'Chelsea Football Club is an English professional football club.',
  };

  it('renders team information properly', () => {
    const onPressMock = jest.fn();
    const onToggleFavMock = jest.fn();

    const { getByText } = render(
      <TeamCard
        item={mockTeam}
        isFavourite={false}
        onPress={onPressMock}
        onToggleFavourite={onToggleFavMock}
        testID="team-card-test"
      />
    );

    expect(getByText('Chelsea')).toBeTruthy();
    expect(getByText('English Premier League')).toBeTruthy();
    expect(getByText('England')).toBeTruthy();
  });

  it('triggers onToggleFavourite when heart button is pressed', () => {
    const onPressMock = jest.fn();
    const onToggleFavMock = jest.fn();

    const { getByTestId } = render(
      <TeamCard
        item={mockTeam}
        isFavourite={false}
        onPress={onPressMock}
        onToggleFavourite={onToggleFavMock}
        testID="team-card-test"
      />
    );

    const favButton = getByTestId('favourite-btn-133602');
    fireEvent.press(favButton);

    expect(onToggleFavMock).toHaveBeenCalledTimes(1);
    expect(onPressMock).not.toHaveBeenCalled();
  });
});
