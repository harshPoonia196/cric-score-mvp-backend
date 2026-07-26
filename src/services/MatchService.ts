import { HttpStatusCodes } from '@src/common/constants';
import { RouteError } from '@src/common/utils';
import { COMMENTARY } from '@src/data/commentary';
import {
  getScorecardForMatch,
  MATCH_DETAILS,
  MATCHES,
} from '@src/data/matches';
import {
  CommentaryEntry,
  MatchDetail,
  MatchStatus,
  MatchSummary,
} from '@src/models/Match.model';

const Errors = {
  MATCH_NOT_FOUND: 'Match not found',
  INVALID_STATUS: 'Invalid status. Use live, upcoming, or completed.',
} as const;

const VALID_STATUSES: MatchStatus[] = ['live', 'upcoming', 'completed'];

function isValidStatus(value: string): value is MatchStatus {
  return VALID_STATUSES.includes(value as MatchStatus);
}

function getAll(status?: string): MatchSummary[] {
  if (status !== undefined) {
    if (!isValidStatus(status)) {
      throw new RouteError(HttpStatusCodes.BAD_REQUEST, Errors.INVALID_STATUS);
    }
    return MATCHES.filter((match) => match.status === status);
  }
  return MATCHES;
}

function getById(id: string): MatchDetail {
  const summary = MATCHES.find((match) => match.id === id);
  if (!summary) {
    throw new RouteError(HttpStatusCodes.NOT_FOUND, Errors.MATCH_NOT_FOUND);
  }

  const detail = MATCH_DETAILS[id];
  if (detail) {
    return detail;
  }

  return {
    ...summary,
    scorecard: getScorecardForMatch(id),
  };
}

function getCommentary(id: string): CommentaryEntry[] {
  const exists = MATCHES.some((match) => match.id === id);
  if (!exists) {
    throw new RouteError(HttpStatusCodes.NOT_FOUND, Errors.MATCH_NOT_FOUND);
  }
  return COMMENTARY[id] ?? [];
}

export default {
  Errors,
  getAll,
  getById,
  getCommentary,
} as const;
