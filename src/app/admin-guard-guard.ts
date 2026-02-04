import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginAuthentication } from './login-authentication';

export const adminGuardGuard: CanActivateFn = (route, state) => {
  const auth = inject(LoginAuthentication);
  const router = inject(Router);

  if (auth.isAdmin()) return true;

  router.navigate(['/no-access']);
  return false;
};
