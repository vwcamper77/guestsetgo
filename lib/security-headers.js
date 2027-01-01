const FIREBASE_PROJECT = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "guestsetgo-123";
const FIREBASE_AUTH_HOST = `${FIREBASE_PROJECT}.firebaseapp.com`;

function contentSecurityPolicy() {
  const isDev = process.env.NODE_ENV !== "production";
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'self' https://checkout.stripe.com https://billing.stripe.com",
    // Next.js App Router injects inline bootstrap scripts; JSON-LD is also inline.
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google-analytics.com https://apis.google.com https://www.gstatic.com https://www.google.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://firebasestorage.googleapis.com https://www.google-analytics.com https://www.googletagmanager.com https://www.socialmediareminder.com https://socialmediareminder.com",
    "font-src 'self' data:",
    `connect-src 'self' https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://www.googleapis.com https://firebase.googleapis.com https://firebaseinstallations.googleapis.com https://firebasestorage.googleapis.com https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://${FIREBASE_AUTH_HOST} https://*.googleapis.com`,
    `frame-src 'self' https://${FIREBASE_AUTH_HOST} https://*.firebaseapp.com https://accounts.google.com https://*.google.com https://checkout.stripe.com https://js.stripe.com https://hooks.stripe.com`,
    "worker-src 'self' blob:",
    "upgrade-insecure-requests",
  ].join("; ");
}

function securityHeaders() {
  return [
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()" },
    { key: "Content-Security-Policy", value: contentSecurityPolicy() },
    // Vercel adds Access-Control-Allow-Origin: * on HTML and static assets. Override it
    // with the canonical site origin. API routes do not need a wildcard CORS policy.
    { key: "Access-Control-Allow-Origin", value: "https://www.guestsetgo.com" },
  ];
}

module.exports = { contentSecurityPolicy, securityHeaders };
