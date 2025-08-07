import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { supabaseAdmin } from '../config/supabase';

interface SupabaseJwtPayload extends jwt.JwtPayload {
  sub: string;         // user UUID
  role?: string;       // usually "authenticated"
  // plus any other default Supabase claims...
}

interface AuthedRequest extends Request {
  user?: {
    userId: string;
    role: string;
  };
}

export const requireAuth = (allowedRoles: string[] = []) => {
  return async (req: AuthedRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'No token provided' });

    const token = authHeader.split(' ')[1];
    let payload: SupabaseJwtPayload;
    try {
      payload = jwt.verify(token, process.env.SUPABASE_JWT_SECRET!) as SupabaseJwtPayload;
    } catch {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    const userId = payload.sub;
    // fetch the user’s role from your profiles table
    const { data: profile, error } = await supabaseAdmin
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single();

    if (error || !profile) {
      return res.status(403).json({ error: 'User profile not found' });
    }

    if (allowedRoles.length && !allowedRoles.includes(profile.role)) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // attach for downstream handlers
    req.user = { userId, role: profile.role };
    next();
  };
};
