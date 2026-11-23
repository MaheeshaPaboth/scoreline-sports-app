import favouritesReducer, {
  hydrateFavourites,
  toggleFavourite,
  FavouritesState,
} from '../../src/features/favourites/slice/favouritesSlice';
import { SportsTeam } from '../../src/shared/services/storage';

describe('favouritesSlice reducer', () => {
  const mockTeam: SportsTeam = {
    idTeam: '133612',
    strTeam: 'Liverpool',
    strLeague: 'English Premier League',
    strStadium: 'Anfield',
    strCountry: 'England',
    strBadge: 'https://www.thesportsdb.com/images/media/team/badge/liverpool.png',
    strDescriptionEN: 'Liverpool Football Club is a professional football club.',
  };

  const initialState: FavouritesState = {
    items: [],
  };

  it('should populate favourites list on hydrateFavourites.fulfilled', () => {
    const action = {
      type: hydrateFavourites.fulfilled.type,
      payload: [mockTeam],
    };
    const nextState = favouritesReducer(initialState, action);
    expect(nextState.items).toHaveLength(1);
    expect(nextState.items[0].strTeam).toBe('Liverpool');
  });

  it('should update favourites on toggleFavourite.fulfilled', () => {
    const action = {
      type: toggleFavourite.fulfilled.type,
      payload: [mockTeam],
    };
    const nextState = favouritesReducer(initialState, action);
    expect(nextState.items).toEqual([mockTeam]);
  });
});
