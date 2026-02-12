import { Router } from 'express';
import router from './modules/auth/auth.routes';
const routes = Router();

routes.use('/auth', router);

export default routes;
