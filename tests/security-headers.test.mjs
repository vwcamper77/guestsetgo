import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { securityHeaders, contentSecurityPolicy } = require("../lib/security-headers.js");
const nextConfig = require("../next.config.js");

test("security headers cover HSTS, framing, CSP and remove wildcard CORS", async () => {
  const headers = Object.fromEntries(securityHeaders().map(({ key, value }) => [key, value]));
  assert.equal(headers["Strict-Transport-Security"], "max-age=63072000; includeSubDomains; preload");
  assert.equal(headers["X-Content-Type-Options"], "nosniff");
  assert.equal(headers["X-Frame-Options"], "DENY");
  assert.equal(headers["Referrer-Policy"], "strict-origin-when-cross-origin");
  assert.match(headers["Permissions-Policy"], /camera=\(\)/);
  assert.match(headers["Permissions-Policy"], /microphone=\(\)/);
  assert.match(headers["Permissions-Policy"], /geolocation=\(\)/);
  assert.equal(headers["Access-Control-Allow-Origin"], "https://www.guestsetgo.com");
  assert.notEqual(headers["Access-Control-Allow-Origin"], "*");

  const csp = contentSecurityPolicy();
  assert.match(csp, /frame-ancestors 'none'/);
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /https:\/\/checkout\.stripe\.com/);
  assert.match(csp, /https:\/\/identitytoolkit\.googleapis\.com/);
  assert.match(csp, /https:\/\/firebasestorage\.googleapis\.com/);
  assert.match(csp, /https:\/\/www\.googletagmanager\.com/);
  assert.equal(nextConfig.poweredByHeader, false);

  const configured = await nextConfig.headers();
  assert.ok(configured.some((entry) => entry.headers.some((header) => header.key === "Content-Security-Policy")));
});
