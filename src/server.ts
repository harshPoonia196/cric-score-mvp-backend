import cors from 'cors';
import express, { Request, Response } from 'express';
import helmet from 'helmet';
import logger from 'jet-logger';
import morgan from 'morgan';

import { Paths } from '@src/common/constants';
import { HttpStatusCodes } from '@src/common/constants';
import { sendError, RouteError } from '@src/common/utils';
import BaseRouter from '@src/routes/apiRouter';

import { EnvVars, NodeEnvs } from './common/constants';

const app = express();

// **** Middleware **** //

// Basic middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Show routes called in console during development
if (EnvVars.NodeEnv === NodeEnvs.DEV) {
  app.use(morgan('dev'));
}

// Security
if (EnvVars.NodeEnv === NodeEnvs.PRODUCTION) {
  app.use(helmet());
}

// Add APIs, must be after middleware
app.use(Paths._, BaseRouter);

// Add error handler
app.use((err: Error, _: Request, res: Response) => {
  if (EnvVars.NodeEnv !== NodeEnvs.TEST.valueOf()) {
    logger.err(err, true);
  }
  if (err instanceof RouteError) {
    sendError(res, err.message, err.status);
    return;
  }
  sendError(res, 'Internal server error', HttpStatusCodes.INTERNAL_SERVER_ERROR);
});


export default app;
