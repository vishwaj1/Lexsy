// src/routes/authRoutes.ts
import express from 'express';
import { signup } from '../controllers/authController';

const router = express.Router();

// POST /auth/signup
// Creates a new Supabase user (auto-confirmed) via the Admin API
router.post('/signup', signup);

export default router;
