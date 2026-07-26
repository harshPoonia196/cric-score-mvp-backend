import {
  InningsScorecard,
  MatchDetail,
  MatchSummary,
} from '@src/models/Match.model';

import { TEAMS } from './teams';

export const MATCHES: MatchSummary[] = [
  {
    id: 'match-1',
    title: 'India vs Australia',
    venue: 'Wankhede Stadium, Mumbai',
    status: 'live',
    format: 'T20',
    startTime: '2026-07-24T14:00:00Z',
    team1: {
      team: TEAMS.ind,
      innings: [{ runs: 186, wickets: 4, overs: 20 }],
    },
    team2: {
      team: TEAMS.aus,
      innings: [{ runs: 142, wickets: 6, overs: 16.4 }],
    },
    statusText: 'AUS need 45 runs from 20 balls',
  },
  {
    id: 'match-2',
    title: 'England vs Pakistan',
    venue: 'Lord\'s, London',
    status: 'live',
    format: 'ODI',
    startTime: '2026-07-24T10:30:00Z',
    team1: {
      team: TEAMS.eng,
      innings: [{ runs: 278, wickets: 8, overs: 50 }],
    },
    team2: {
      team: TEAMS.pak,
      innings: [{ runs: 195, wickets: 3, overs: 32 }],
    },
    statusText: 'PAK need 84 runs from 108 balls',
  },
  {
    id: 'match-3',
    title: 'New Zealand vs South Africa',
    venue: 'Eden Park, Auckland',
    status: 'upcoming',
    format: 'T20',
    startTime: '2026-07-25T06:00:00Z',
    team1: {
      team: TEAMS.nz,
      innings: [],
    },
    team2: {
      team: TEAMS.sa,
      innings: [],
    },
    statusText: 'Starts tomorrow at 11:30 AM local',
  },
  {
    id: 'match-4',
    title: 'India vs England',
    venue: 'MCG, Melbourne',
    status: 'upcoming',
    format: 'Test',
    startTime: '2026-07-26T04:00:00Z',
    team1: {
      team: TEAMS.ind,
      innings: [],
    },
    team2: {
      team: TEAMS.eng,
      innings: [],
    },
    statusText: 'Starts in 2 days',
  },
  {
    id: 'match-5',
    title: 'Australia vs Pakistan',
    venue: 'SCG, Sydney',
    status: 'completed',
    format: 'T20',
    startTime: '2026-07-23T09:00:00Z',
    team1: {
      team: TEAMS.aus,
      innings: [{ runs: 168, wickets: 7, overs: 20 }],
    },
    team2: {
      team: TEAMS.pak,
      innings: [{ runs: 152, wickets: 10, overs: 19.2 }],
    },
    result: 'Australia won by 16 runs',
    statusText: 'Australia won by 16 runs',
  },
  {
    id: 'match-6',
    title: 'South Africa vs New Zealand',
    venue: 'Newlands, Cape Town',
    status: 'completed',
    format: 'ODI',
    startTime: '2026-07-22T08:00:00Z',
    team1: {
      team: TEAMS.sa,
      innings: [{ runs: 312, wickets: 6, overs: 50 }],
    },
    team2: {
      team: TEAMS.nz,
      innings: [{ runs: 298, wickets: 9, overs: 50 }],
    },
    result: 'South Africa won by 14 runs',
    statusText: 'South Africa won by 14 runs',
  },
];

export const MATCH_DETAILS: Record<string, MatchDetail> = {
  'match-1': {
    ...MATCHES[0],
    scorecard: [
      {
        team: TEAMS.ind,
        total: { runs: 186, wickets: 4, overs: 20 },
        extras: 12,
        batting: [
          {
            playerName: 'R Sharma',
            runs: 68,
            balls: 42,
            fours: 6,
            sixes: 4,
            strikeRate: 161.9,
            dismissal: 'c Head b Starc',
          },
          {
            playerName: 'V Kohli',
            runs: 52,
            balls: 38,
            fours: 5,
            sixes: 1,
            strikeRate: 136.8,
            dismissal: 'b Cummins',
          },
          {
            playerName: 'S Gill',
            runs: 34,
            balls: 22,
            fours: 4,
            sixes: 1,
            strikeRate: 154.5,
            dismissal: 'run out (Maxwell)',
          },
          {
            playerName: 'H Pandya',
            runs: 20,
            balls: 12,
            fours: 1,
            sixes: 2,
            strikeRate: 166.7,
            dismissal: 'not out',
          },
        ],
        bowling: [
          {
            playerName: 'M Starc',
            overs: 4,
            maidens: 0,
            runs: 38,
            wickets: 1,
            economy: 9.5,
          },
          {
            playerName: 'P Cummins',
            overs: 4,
            maidens: 0,
            runs: 42,
            wickets: 1,
            economy: 10.5,
          },
          {
            playerName: 'A Zampa',
            overs: 4,
            maidens: 0,
            runs: 35,
            wickets: 1,
            economy: 8.75,
          },
          {
            playerName: 'G Maxwell',
            overs: 4,
            maidens: 0,
            runs: 32,
            wickets: 1,
            economy: 8.0,
          },
        ],
      },
      {
        team: TEAMS.aus,
        total: { runs: 142, wickets: 6, overs: 16.4 },
        extras: 8,
        batting: [
          {
            playerName: 'T Head',
            runs: 45,
            balls: 32,
            fours: 5,
            sixes: 2,
            strikeRate: 140.6,
            dismissal: 'b Bumrah',
          },
          {
            playerName: 'T David',
            runs: 38,
            balls: 24,
            fours: 3,
            sixes: 3,
            strikeRate: 158.3,
            dismissal: 'c Kohli b Chahal',
          },
          {
            playerName: 'G Maxwell',
            runs: 28,
            balls: 18,
            fours: 2,
            sixes: 2,
            strikeRate: 155.6,
            dismissal: 'b Pandya',
          },
          {
            playerName: 'M Marsh',
            runs: 15,
            balls: 14,
            fours: 1,
            sixes: 0,
            strikeRate: 107.1,
            dismissal: 'not out',
          },
        ],
        bowling: [
          {
            playerName: 'J Bumrah',
            overs: 3.4,
            maidens: 0,
            runs: 28,
            wickets: 2,
            economy: 7.64,
          },
          {
            playerName: 'H Pandya',
            overs: 4,
            maidens: 0,
            runs: 34,
            wickets: 1,
            economy: 8.5,
          },
          {
            playerName: 'Y Chahal',
            overs: 4,
            maidens: 0,
            runs: 38,
            wickets: 2,
            economy: 9.5,
          },
          {
            playerName: 'K Yadav',
            overs: 4,
            maidens: 0,
            runs: 32,
            wickets: 1,
            economy: 8.0,
          },
        ],
      },
    ],
  },
  'match-2': {
    ...MATCHES[1],
    scorecard: [
      {
        team: TEAMS.eng,
        total: { runs: 278, wickets: 8, overs: 50 },
        extras: 15,
        batting: [
          {
            playerName: 'J Root',
            runs: 89,
            balls: 102,
            fours: 8,
            sixes: 1,
            strikeRate: 87.3,
            dismissal: 'c Rizwan b Shaheen',
          },
          {
            playerName: 'J Bairstow',
            runs: 72,
            balls: 68,
            fours: 9,
            sixes: 2,
            strikeRate: 105.9,
            dismissal: 'b Naseem',
          },
        ],
        bowling: [
          {
            playerName: 'S Afridi',
            overs: 10,
            maidens: 1,
            runs: 52,
            wickets: 2,
            economy: 5.2,
          },
          {
            playerName: 'N Shah',
            overs: 10,
            maidens: 0,
            runs: 58,
            wickets: 3,
            economy: 5.8,
          },
        ],
      },
      {
        team: TEAMS.pak,
        total: { runs: 195, wickets: 3, overs: 32 },
        extras: 6,
        batting: [
          {
            playerName: 'B Azam',
            runs: 78,
            balls: 95,
            fours: 7,
            sixes: 0,
            strikeRate: 82.1,
            dismissal: 'not out',
          },
          {
            playerName: 'M Rizwan',
            runs: 52,
            balls: 61,
            fours: 4,
            sixes: 1,
            strikeRate: 85.2,
            dismissal: 'c Root b Woakes',
          },
        ],
        bowling: [
          {
            playerName: 'C Woakes',
            overs: 8,
            maidens: 1,
            runs: 38,
            wickets: 2,
            economy: 4.75,
          },
          {
            playerName: 'A Rashid',
            overs: 8,
            maidens: 0,
            runs: 42,
            wickets: 1,
            economy: 5.25,
          },
        ],
      },
    ],
  },
  'match-5': {
    ...MATCHES[4],
    scorecard: [
      {
        team: TEAMS.aus,
        total: { runs: 168, wickets: 7, overs: 20 },
        extras: 10,
        batting: [
          {
            playerName: 'D Warner',
            runs: 55,
            balls: 36,
            fours: 6,
            sixes: 2,
            strikeRate: 152.8,
            dismissal: 'c Rizwan b Shaheen',
          },
        ],
        bowling: [
          {
            playerName: 'S Afridi',
            overs: 4,
            maidens: 0,
            runs: 32,
            wickets: 2,
            economy: 8.0,
          },
        ],
      },
      {
        team: TEAMS.pak,
        total: { runs: 152, wickets: 10, overs: 19.2 },
        extras: 8,
        batting: [
          {
            playerName: 'B Azam',
            runs: 48,
            balls: 40,
            fours: 5,
            sixes: 1,
            strikeRate: 120.0,
            dismissal: 'b Starc',
          },
        ],
        bowling: [
          {
            playerName: 'M Starc',
            overs: 4,
            maidens: 0,
            runs: 28,
            wickets: 3,
            economy: 7.0,
          },
        ],
      },
    ],
  },
  'match-6': {
    ...MATCHES[5],
    scorecard: [
      {
        team: TEAMS.sa,
        total: { runs: 312, wickets: 6, overs: 50 },
        extras: 14,
        batting: [
          {
            playerName: 'Q de Kock',
            runs: 112,
            balls: 98,
            fours: 12,
            sixes: 3,
            strikeRate: 114.3,
            dismissal: 'c Williamson b Boult',
          },
        ],
        bowling: [
          {
            playerName: 'T Boult',
            overs: 10,
            maidens: 0,
            runs: 58,
            wickets: 2,
            economy: 5.8,
          },
        ],
      },
      {
        team: TEAMS.nz,
        total: { runs: 298, wickets: 9, overs: 50 },
        extras: 11,
        batting: [
          {
            playerName: 'K Williamson',
            runs: 98,
            balls: 105,
            fours: 9,
            sixes: 1,
            strikeRate: 93.3,
            dismissal: 'c Markram b Rabada',
          },
        ],
        bowling: [
          {
            playerName: 'K Rabada',
            overs: 10,
            maidens: 0,
            runs: 55,
            wickets: 3,
            economy: 5.5,
          },
        ],
      },
    ],
  },
};

/** Upcoming matches have no scorecard yet; completed/live without detail use summary only. */
export function getScorecardForMatch(matchId: string): InningsScorecard[] {
  return MATCH_DETAILS[matchId]?.scorecard ?? [];
}
