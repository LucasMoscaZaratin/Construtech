import jwt from 'jsonwebtoken';
import { env } from '@/config/env';
import { user_role } from '@prisma/client';

export interface AccessTokenPayload {
  sub: number;
  companyId: number;
  role: user_role;
}

function isAccessTokenPayload(payload: any): payload is AccessTokenPayload {
  return (
    payload &&
    typeof payload === 'object' &&
    typeof payload.sub === 'number' &&
    typeof payload.companyId === 'number' &&
    Object.values(user_role).includes(payload.role)
  );
}

export const generateAccessToken = (payload: AccessTokenPayload): string => {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '15m' });
};

export const generateRefreshToken = (userId: number): string => {
  return jwt.sign({ sub: userId }, env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
};

export const verifyAccessToken = (token: string): AccessTokenPayload => {
  const decoded = jwt.verify(token, env.JWT_SECRET);

  if (typeof decoded === 'string' || !isAccessTokenPayload(decoded)) {
    throw new Error('Token inválido');
  }

  return decoded;
};
