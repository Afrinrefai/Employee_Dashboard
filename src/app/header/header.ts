import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Service } from '../service';
import { LoginAuthentication } from '../login-authentication';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {

  employees: any[] = [];

  constructor(private empdata: Service, public auth: LoginAuthentication) { }

  ngOnInit() {
    this.empdata.getUser().subscribe((val: any) => { this.employees = val; });
  }
}
