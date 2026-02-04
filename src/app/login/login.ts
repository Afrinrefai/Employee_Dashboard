import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginAuthentication } from '../login-authentication';
import { Service } from '../service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports : [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

  data: any[] = [];
  myform!: FormGroup;

  constructor(private fb: FormBuilder, private service: Service, private auth: LoginAuthentication, private router: Router
  ) {}

  ngOnInit() {
    this.myform = this.fb.group({
      id: ['', Validators.required],
      password: ['', Validators.required],
      role: ['', Validators.required],
    });

    this.service.getUser().subscribe((val: any) => {
      this.data = val;
    });
  }

  onSubmit() {
    const { id, password, role } = this.myform.value;

    const user = this.data.find(
      emp =>
        emp.id == id &&
        emp.password === password &&
        emp.role === role
    );

    if (!user) {
      alert('Invalid credentials');
      return;
    }

    this.auth.login(user);

    this.router.navigate(['/dashboard']);
  }
}
