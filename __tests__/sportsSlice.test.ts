import sportsReducer, {
  setOfflineStatus,
  hydrateCachedTeams,
} from '../src/features/sports/slice/sportsSlice';
import { SportsTeam } from '../src/shared/services/storage';

const mockTeam: SportsTeam = {
  idTeam: '133604',
  strTeam: 'Arsenal',
  strLeague: 'English Premier League',
  strStadium: 'Emirates Stadium',
  strCountry: 'England',
  strBadge: 'https://example.com/arsenal.png',
  strDescriptionEN: 'North London football club.',
};

describe('sportsSlice Offline-First Behavior', () => {
  it('updates isOffline flag when network status changes', () => {
    const initialState = { items: [], loading: false, error: null, isOffline: false };
    const nextState = sportsReducer(initialState, setOfflineStatus(true));
    expect(nextState.isOffline).toBe(true);
  });

  it('hydrates cached teams when items list is empty', () => {
    const initialState = { items: [], loading: false, error: null, isOffline: true };
    const action = { type: hydrateCachedTeams.fulfilled.type, payload: [mockTeam] };
    const nextState = sportsReducer(initialState, action);
    expect(nextState.items).toHaveLength(1);
    expect(nextState.items[0].strTeam).toBe('Arsenal');
  });
});

