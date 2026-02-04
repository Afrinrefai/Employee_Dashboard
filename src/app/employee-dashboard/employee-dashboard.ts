import { Component, OnInit } from '@angular/core';
import { Service } from '../service';
import { EmployeeList } from '../employee-list/employee-list';
import { Header } from '../header/header';
import { CommonModule } from '@angular/common';
import { LoginAuthentication } from '../login-authentication';

@Component({
  selector: 'app-employee-dashboard',
  imports: [ CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css',
})
export class EmployeeDashboard implements OnInit {
  data: any[] = [];
  toEditdata: any [] = [];

  constructor(private empData: Service, public auth: LoginAuthentication) {

  }

  ngOnInit() {
    this.empData.getUser().subscribe((val: any) => {
      this.data = val;
      console.log(this.data);
      
    });
  }

  addData(newData: any){
    this.empData.addUser(newData).subscribe();
  }
  
  deleteData(id: number) {
    this.empData.deleteUser(id).subscribe(() => {
      this.data = this.data.filter(emp => emp.id !== id);
    });
  }

  editData(id: number, emp: any) {
    this.empData.updateUser(id, emp);
  }

}
