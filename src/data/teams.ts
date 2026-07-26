import { Team } from '@src/models/Match.model';

export const TEAMS: Record<string, Team> = {
  ind: { id: 'ind', name: 'India', shortName: 'IND' },
  aus: { id: 'aus', name: 'Australia', shortName: 'AUS' },
  eng: { id: 'eng', name: 'England', shortName: 'ENG' },
  pak: { id: 'pak', name: 'Pakistan', shortName: 'PAK' },
  nz: { id: 'nz', name: 'New Zealand', shortName: 'NZ' },
  sa: { id: 'sa', name: 'South Africa', shortName: 'SA' },
};
