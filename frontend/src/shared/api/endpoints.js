export const apiBaseUrl = env => env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Socket.IO connects to the root namespace, even when HTTP uses an /api prefix.
export const socketOrigin = (env, pageUrl) => new URL(env.VITE_SOCKET_URL || apiBaseUrl(env), pageUrl).origin;
