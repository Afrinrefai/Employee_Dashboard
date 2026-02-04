import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoginAuthentication {

  private adminRoles = ['CEO', 'Manager'];
  adminMode = false;
  isLoggedIn = false;

  login(user: any) {
    this.isLoggedIn = true;
    this.adminMode = this.adminRoles.includes(user.role);
  }

  logout() {
    this.isLoggedIn = false;
    this.adminMode = false;
  }

  isAdmin() {
    return this.adminMode;
  }
}
