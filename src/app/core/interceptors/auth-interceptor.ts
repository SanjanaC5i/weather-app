import { HttpInterceptorFn } from '@angular/common/http';

/**
 * Functional HTTP interceptor. Right now it just logs outgoing requests —
 * this is the place you'd attach an Authorization header once you have a
 * real backend and real tokens.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  console.log(`[HTTP] ${req.method} ${req.url}`);
  return next(req);
};
