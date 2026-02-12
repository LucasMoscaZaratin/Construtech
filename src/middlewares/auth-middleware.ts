import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '@/libs/jwt';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const auth = req.headers.authorization;

  if (!auth) return res.status(401).json({ message: 'Token não informado' });

  const [, token] = auth.split('');

  try {
    const decoded = verifyAccessToken(token);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: 'Token inválido ou expirado' });
  }
};
