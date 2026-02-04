import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Service } from '../service';
import { Shared } from '../shared';

@Component({
  selector: 'app-employee-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm implements OnInit {

  data: [] = [];
  addMode: boolean = true;
  myform!: FormGroup;

  constructor(private fb: FormBuilder, private empData: Service, private editService: Shared) {
    this.myform = this.fb.group({
      id: ['', Validators.required],
      name: ['', Validators.required],
      password: ['', Validators.required],
      role: ['', Validators.required],
    })
  }

  ngOnInit() {
    this.empData.getUser().subscribe((val: any) => {
      this.data = val;
    });
    const user = this.editService.getEditUser();
    if (user) {
      this.addMode = false;
      this.myform.patchValue(user);
      this.editService.clearEditUser();
    }
  }

  addData(myform: any) {
    const newRow = myform.value;
    this.empData.addUser(newRow).subscribe();
    console.log(newRow);
    console.log("Record Added");
    this.myform.reset;
  }

  deleteData(id: number) {
    this.empData.deleteUser(id).subscribe();
    console.log("Record Deleted");
  }

  cancelEdit() {
    this.addMode = true;
    this.myform.reset();
  }

  saveEdit() {
    if (this.myform.valid) {
      const updatedUser = this.myform.value;
      this.empData.updateUser(this.myform.value.id, updatedUser).subscribe();
      console.log('Saved:', updatedUser);
      this.addMode = true;
      this.myform.reset();
    }
  }


}
