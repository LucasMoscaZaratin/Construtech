import { Request, Response, NextFunction } from 'express';
import { user_role } from '@prisma/client';

export const requireRole = (...roles: user_role[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Não autenticado' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Sem permissão' });
    }

    next();
  };
};
