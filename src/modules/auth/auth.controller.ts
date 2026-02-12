import { Request, Response } from 'express';
import { loginService } from './auth.service';

export const loginController = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const result = await loginService(email, password);
    return res.json(result);
  } catch (err: any) {
    return res.status(401).json({ message: err.message });
  }
};
