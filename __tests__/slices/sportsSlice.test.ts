import sportsReducer, {
  setOfflineStatus,
  hydrateCachedTeams,
  SportsState,
} from '../../src/features/sports/slice/sportsSlice';
import { SportsTeam } from '../../src/shared/services/storage';

describe('sportsSlice reducer & offline-first logic', () => {
  const mockTeam: SportsTeam = {
    idTeam: '133604',
    strTeam: 'Arsenal',
    strLeague: 'English Premier League',
    strStadium: 'Emirates Stadium',
    strCountry: 'England',
    strBadge: 'https://www.thesportsdb.com/images/media/team/badge/arsenal.png',
    strDescriptionEN: 'Arsenal Football Club is a professional football club.',
  };

  const initialState: SportsState = {
    items: [],
    loading: false,
    error: null,
    isOffline: false,
  };

  it('should update isOffline flag when setOfflineStatus is dispatched', () => {
    const stateOffline = sportsReducer(initialState, setOfflineStatus(true));
    expect(stateOffline.isOffline).toBe(true);

    const stateOnline = sportsReducer(stateOffline, setOfflineStatus(false));
    expect(stateOnline.isOffline).toBe(false);
  });

  it('should hydrate cached sports items without losing data', () => {
    const hydratedAction = {
      type: hydrateCachedTeams.fulfilled.type,
      payload: [mockTeam],
    };
    const nextState = sportsReducer(initialState, hydratedAction);
    expect(nextState.items).toHaveLength(1);
    expect(nextState.items[0].strTeam).toBe('Arsenal');
    expect(nextState.items[0].idTeam).toBe('133604');
  });
});
