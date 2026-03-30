import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegistarserviceService } from '../services/registarservice.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registar',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './registar.component.html',
  styleUrl: './registar.component.css'
})
export class RegistarComponent {
  constructor(private registarservice : RegistarserviceService,
    private router : Router){

  }
  signupForm = new FormGroup({
    userName : new FormControl('',[Validators.required]),
    firstName : new FormControl('',[Validators.required]),
    lastName : new FormControl('',[Validators.required]),
    mailID : new FormControl('', [Validators.required, Validators.email]),
    
    gender: new FormControl('', [Validators.required]),
    phoneNumber: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[0-9]{10}$/)
    ]),
    dob: new FormControl('',[Validators.required]),
    password: new FormControl('',[Validators.required])

  })
onSubmit(){
  if (this.signupForm.valid) {
    console.log('Registration Data:', this.signupForm.value);
    this.registarservice.saveUserDetails(this.signupForm.value)
      .subscribe({
        next: (response) => {
          console.log('Registration success:', response);
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error('Registration failed', err);
        }
      });

  }

}
}
