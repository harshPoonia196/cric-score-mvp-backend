import { Router } from 'express';

import { Paths } from '@src/common/constants';

import MatchRoutes from './MatchRoutes';

const apiRouter = Router();

const matchRouter = Router();

matchRouter.get(Paths.Matches.GetAll, MatchRoutes.getAll);
matchRouter.get(Paths.Matches.Commentary, MatchRoutes.getCommentary);
matchRouter.get(Paths.Matches.GetById, MatchRoutes.getById);

apiRouter.use(Paths.Matches._, matchRouter);

export default apiRouter;
