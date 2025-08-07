// services/auth-service/src/global.d.ts

// Make sure we pull in express’s own types first
import 'express';

// Now augment its Request interface:
declare module 'express' {
  export interface Request {
    /**
     * Populated by requireAuth middleware
     */
    user?: {
      userId: string;
      role:   string;
    };
  }
}
