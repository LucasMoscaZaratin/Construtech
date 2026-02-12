import { AccessTokenPayload } from '@/libs/jwt';

declare global {
  namespace Express {
    interface Request {
      user?: AccessTokenPayload;
      companyId?: number;
    }
  }
}

export {};
