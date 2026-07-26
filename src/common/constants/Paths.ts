import jetPaths from 'jet-paths';

const Paths = {
  _: '/api',
  Matches: {
    _: '/matches',
    GetAll: '/',
    GetById: '/:id',
    Commentary: '/:id/commentary',
  },
} as const;

export const JetPaths = jetPaths(Paths);
export default Paths;
