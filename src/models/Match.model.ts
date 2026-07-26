export type MatchStatus = 'live' | 'upcoming' | 'completed';

export interface Team {
  id: string;
  name: string;
  shortName: string;
}

export interface InningsScore {
  runs: number;
  wickets: number;
  overs: number;
}

export interface TeamScore {
  team: Team;
  innings: InningsScore[];
}

export interface MatchSummary {
  id: string;
  title: string;
  venue: string;
  status: MatchStatus;
  format: string;
  startTime: string;
  team1: TeamScore;
  team2: TeamScore;
  result?: string;
  statusText: string;
}

export interface BattingEntry {
  playerName: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  dismissal?: string;
}

export interface BowlingEntry {
  playerName: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
}

export interface InningsScorecard {
  team: Team;
  total: InningsScore;
  batting: BattingEntry[];
  bowling: BowlingEntry[];
  extras: number;
}

export interface MatchDetail extends MatchSummary {
  scorecard: InningsScorecard[];
}

export interface CommentaryEntry {
  id: string;
  over: string;
  text: string;
  runs: number;
  isWicket: boolean;
  timestamp: string;
}
