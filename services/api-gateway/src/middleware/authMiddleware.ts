import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface SupaPayload extends jwt.JwtPayload {
  sub: string;  // user UUID
}

export function requireAuth(reqRoles: string[] = []) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ error: 'No token' });
    const token = header.split(' ')[1];

    let payload: SupaPayload;
    try {
      payload = jwt.verify(token, process.env.SUPABASE_JWT_SECRET!) as SupaPayload;
    } catch {
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Attach user to req for downstream (optional)
    req.user = { id: payload.sub };
    next();
  };
}
