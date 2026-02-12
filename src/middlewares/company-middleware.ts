import { Request, Response, NextFunction } from 'express';

export const companyMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (!req.user?.companyId) {
    return res.status(403).json({ message: 'Empresa não identificada' });
  }
  req.companyId = req.user?.companyId;
  next();
};
