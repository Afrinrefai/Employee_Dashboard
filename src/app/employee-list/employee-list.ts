import { Component} from '@angular/core';
import { Service } from '../service';
import { Router } from '@angular/router';
import { OnInit, OnChanges } from '@angular/core';
import { Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginAuthentication } from '../login-authentication';
import { Shared } from '../shared';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnChanges, OnInit {
  //  @Input() data!: any ;
   data: any[] = [];

  constructor(private empData: Service , private router: Router, public auth : LoginAuthentication, private editService: Shared) {
  }

  ngOnInit() {
    this.empData.getUser().subscribe((val: any) => {
      this.data = val;
    });
  }

  ngOnChanges(){
    console.log('Changes detected');
    console.log(this.data);
  }

  deleteData(id: number) {
    this.empData.deleteUser(id).subscribe(() => {
      this.data = this.data.filter((emp: any) => emp.id !== id);
    });
  }

  editData( emp: any) {
    this.editService.setEditUser(emp);
    this.router.navigate(['/form']);
  }

}
