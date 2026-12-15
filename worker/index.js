// =====================================================
// Ranchi Pathology — Cloudflare Worker Entry & Router
// =====================================================

import { corsHeaders, jsonResponse, errorResponse, setAllowedOrigin } from './utils/helpers.js';
import { handleAuthRoutes } from './routes/auth.js';
import { handleTestRoutes } from './routes/tests.js';
import { handlePackageRoutes } from './routes/packages.js';
import { handleBranchRoutes } from './routes/branches.js';
import { handleBookingRoutes } from './routes/bookings.js';
import { handlePaymentRoutes } from './routes/payments.js';
import { handleOfferRoutes } from './routes/offers.js';
import { handleReportRoutes } from './routes/reports.js';
import { handleWhatsAppRoutes } from './routes/whatsapp.js';
import { handleDashboardRoutes } from './routes/dashboard.js';
import { handleSettingsRoutes } from './routes/settings.js';

const ROUTE_HANDLERS = [
  handleAuthRoutes,
  handleTestRoutes,
  handlePackageRoutes,
  handleBranchRoutes,
  handleBookingRoutes,
  handlePaymentRoutes,
  handleOfferRoutes,
  handleReportRoutes,
  handleWhatsAppRoutes,
  handleDashboardRoutes,
  handleSettingsRoutes,
];

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || null;
    setAllowedOrigin(env.ALLOWED_ORIGIN || null);

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(origin, env.ALLOWED_ORIGIN),
      });
    }

    const url = new URL(request.url);
    // Normalize trailing slash (except root '/')
    const path = url.pathname.length > 1 && url.pathname.endsWith('/')
      ? url.pathname.slice(0, -1)
      : url.pathname;
    const method = request.method.toUpperCase();

    // Serve static frontend assets for non-API requests (Cloudflare Workers + Assets)
    if (!path.startsWith('/api/') && path !== '/api') {
      if (env.ASSETS) {
        const assetRes = await env.ASSETS.fetch(request);
        if (path.startsWith('/assets/') && assetRes.ok) {
          const cachedAsset = new Response(assetRes.body, assetRes);
          cachedAsset.headers.set('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
          return cachedAsset;
        }
        return assetRes;
      }
    }

    const isPublicCacheable =
      method === 'GET' &&
      !request.headers.get('Authorization') &&
      url.searchParams.get('include_inactive') !== '1' &&
      (
        path === '/api/categories' ||
        path === '/api/tests' ||
        path.startsWith('/api/tests/') ||
        path === '/api/packages' ||
        path.startsWith('/api/packages/') ||
        path === '/api/branches' ||
        /^\/api\/branches\/\d+$/.test(path) ||
        path === '/api/offers/active'
      );

    try {
      // Return edge-cached response for public catalog endpoints
      if (isPublicCacheable && typeof caches !== 'undefined' && caches.default) {
        const cacheKey = new Request(url.toString(), { method: 'GET' });
        const hit = await caches.default.match(cacheKey);
        if (hit) return hit;
      }

      // Health check
      if (path === '/api/health' && method === 'GET') {
        return jsonResponse({
          status: 'ok',
          service: env.APP_NAME || 'Ranchi Pathology',
          environment: env.ENVIRONMENT || 'production',
          timestamp: new Date().toISOString(),
        }, 200, origin);
      }

      // Dispatch to route modules
      for (const handler of ROUTE_HANDLERS) {
        const res = await handler(request, env, path, method, origin);
        if (res) {
          if (isPublicCacheable && res.status === 200 && typeof caches !== 'undefined' && caches.default) {
            const cachedRes = new Response(res.body, res);
            cachedRes.headers.set('Cache-Control', 'public, max-age=60, s-maxage=120, stale-while-revalidate=300');
            const cacheKey = new Request(url.toString(), { method: 'GET' });
            if (ctx && typeof ctx.waitUntil === 'function') {
              ctx.waitUntil(caches.default.put(cacheKey, cachedRes.clone()));
            }
            return cachedRes;
          }
          if (method !== 'GET' && path.startsWith('/api/admin/') && res.status < 400 && typeof caches !== 'undefined' && caches.default && ctx && typeof ctx.waitUntil === 'function') {
            const purgePaths = ['/api/tests', '/api/packages', '/api/categories', '/api/branches', '/api/offers/active'];
            ctx.waitUntil(Promise.all(purgePaths.map(p => caches.default.delete(new Request(`${url.origin}${p}`, { method: 'GET' })))));
          }
          return res;
        }
      }

      return errorResponse(`Route not found: ${method} ${path}`, 404, origin);
    } catch (err) {
      const message = env.ENVIRONMENT === 'demo'
        ? (err?.message || 'Internal server error')
        : 'An unexpected error occurred. Please try again.';
      return errorResponse(message, 500, origin);
    }
  },
};
