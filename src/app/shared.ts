import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Shared {
  private editUser: any;

  setEditUser(user: any) {
    this.editUser = user;
  }

  getEditUser() {
    return this.editUser;
  }

  clearEditUser() {
    this.editUser = null;
  }
  
}
