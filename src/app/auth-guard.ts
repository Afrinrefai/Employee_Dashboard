import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Service } from './service';
import { LoginAuthentication } from './login-authentication';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const empStatus = inject(LoginAuthentication);

  if(empStatus.adminMode){
    return true;
  }
  else{
    router.navigate(['/dashboard']);
    return false;
  }
  
};
