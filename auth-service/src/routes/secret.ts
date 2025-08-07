import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware';
import { Request } from 'express';
const router = Router();

router.get(
  '/me',
  requireAuth(),
  (req, res) => {
    const user = (req as Request & { user?: { userId: string; role: string } }).user;
    res.json({ user });
  }
);

router.get(
  '/admin',
  requireAuth(['admin']), // only admins
  (req, res) => res.send('👑 Hello, Admin')
);

export default router;
