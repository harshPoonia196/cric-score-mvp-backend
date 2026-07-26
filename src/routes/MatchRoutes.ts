import { sendSuccess } from '@src/common/utils';
import MatchService from '@src/services/MatchService';

import { Req, Res } from './common/express-types';

/**
 * GET /api/matches
 * GET /api/matches?status=live|upcoming|completed
 */
function getAll(req: Req, res: Res) {
  const status =
    typeof req.query.status === 'string' ? req.query.status : undefined;
  const matches = MatchService.getAll(status);
  sendSuccess(res, matches);
}

/**
 * GET /api/matches/:id
 */
function getById(req: Req, res: Res) {
  const match = MatchService.getById(req.params.id);
  sendSuccess(res, match);
}

/**
 * GET /api/matches/:id/commentary
 */
function getCommentary(req: Req, res: Res) {
  const commentary = MatchService.getCommentary(req.params.id);
  sendSuccess(res, commentary);
}

export default {
  getAll,
  getById,
  getCommentary,
} as const;
