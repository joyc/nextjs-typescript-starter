import NextAuth from 'next-auth';
import { authConfig } from 'app/auth.config';

export default NextAuth(authConfig).auth;

export const config = {
  // Limit auth middleware to only protected routes to avoid unintended redirects/loops
  matcher: ['/protected/:path*'],
};
