import favouritesReducer, {
  toggleFavourite,
  hydrateFavourites,
} from '../src/features/favourites/slice/favouritesSlice';
import { SportsTeam } from '../src/shared/services/storage';

const mockTeam: SportsTeam = {
  idTeam: '133613',
  strTeam: 'Manchester City',
  strLeague: 'English Premier League',
  strStadium: 'Etihad Stadium',
  strCountry: 'England',
  strBadge: 'https://example.com/mancity.png',
  strDescriptionEN: 'Manchester football club.',
};

describe('favouritesSlice Reducer', () => {
  it('restores saved favourites on app startup', () => {
    const action = { type: hydrateFavourites.fulfilled.type, payload: [mockTeam] };
    const state = favouritesReducer({ items: [] }, action);
    expect(state.items).toEqual([mockTeam]);
  });

  it('updates state when toggleFavourite resolves', () => {
    const addAction = { type: toggleFavourite.fulfilled.type, payload: [mockTeam] };
    const addedState = favouritesReducer({ items: [] }, addAction);
    expect(addedState.items).toHaveLength(1);

    const removeAction = { type: toggleFavourite.fulfilled.type, payload: [] };
    const removedState = favouritesReducer(addedState, removeAction);
    expect(removedState.items).toHaveLength(0);
  });
});

