import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Service {
  
  constructor(private http: HttpClient){ }

  getUser(){
    return this.http.get("http://localhost:3000/employee_data")
  }

  addUser(data: any){
    return this.http.post("http://localhost:3000/employee_data", data)
  }

  deleteUser(id: number){
    return this.http.delete(`http://localhost:3000/employee_data/${id}`)
  }

  updateUser(id:number, data: any){
    return this.http.put(`http://localhost:3000/employee_data/${id}`, data)
  }
  
}
