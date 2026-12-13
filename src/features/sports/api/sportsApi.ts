import type { SportsTeam } from '../../../shared/services/storage';

const baseUrl = 'https://www.thesportsdb.com/api/v1/json/123';

async function loadTeams(path: string): Promise<SportsTeam[]> {
  const response = await fetch(baseUrl + path);
  if (!response.ok) {
    throw new Error('Unable to load teams.');
  }
  const data = await response.json();
  if (data.teams === null) {
    return [];
  }
  if (!Array.isArray(data.teams)) {
    throw new Error('Unexpected team data.');
  }
  return data.teams;
}

export const sportsApi = {
  fetchTeams: () => loadTeams('/search_all_teams.php?l=English%20Premier%20League'),
  async fetchTeamById(id: string) {
    const teams = await loadTeams('/lookupteam.php?id=' + encodeURIComponent(id));
    return teams[0] ?? null;
  },
};
