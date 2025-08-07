import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { requireAuth } from './middleware/authMiddleware';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// 1) Public auth endpoints
app.use(
  '/auth',
  createProxyMiddleware({
    target: process.env.AUTH_SERVICE_URL!,
    changeOrigin: true,
    pathRewrite: { '^/auth': '' },
  })
);

app.use(
  '/api/me',
  createProxyMiddleware({
    target: process.env.AUTH_SERVICE_URL!,
    changeOrigin: true,
    pathRewrite: { '^/api': '' }, // or adjust as needed
  })
);

// 2) All other /api/* routes require a valid JWT
const proxyOptions = (target: string) => ({
  target,
  changeOrigin: true,
  pathRewrite: (path: string) => path.replace(/^\/api\/[^\/]+/, ''),
});

app.use(requireAuth()); // apply to all beneath

app.use(
  '/api/onboarding',
  createProxyMiddleware(proxyOptions(process.env.ONBOARDING_SERVICE_URL!))
);
app.use(
  '/api/payment',
  createProxyMiddleware(proxyOptions(process.env.PAYMENT_SERVICE_URL!))
);
app.use(
  '/api/workflow',
  createProxyMiddleware(proxyOptions(process.env.WORKFLOW_SERVICE_URL!))
);
app.use(
  '/api/docgen',
  createProxyMiddleware(proxyOptions(process.env.DOCGEN_SERVICE_URL!))
);
app.use(
  '/api/notification',
  createProxyMiddleware(proxyOptions(process.env.NOTIF_SERVICE_URL!))
);



const PORT = parseInt(process.env.PORT!) || 4000;
app.listen(PORT, () => {
  console.log(`API Gateway listening on http://localhost:${PORT}`);
});
