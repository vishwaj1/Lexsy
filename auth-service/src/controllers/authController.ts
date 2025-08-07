// src/controllers/authController.ts
import { Request, Response } from 'express';
import { supabaseAdmin } from '../config/supabase';

export const signup = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,   // auto-confirm if you like
  });
  if (error) return res.status(400).json({ error: error.message });
  return res.status(201).json({ user: data.user });
};
