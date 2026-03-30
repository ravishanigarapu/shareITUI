import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { Router } from '@angular/router';
import { LoginserviceService } from '../services/loginservice.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  constructor(private router: Router,private loginService : LoginserviceService) {}
onSubmit() {

if (this.loginForm.invalid) {
      return;
    }

    this.loginService.getUserDetails(this.loginForm.value)
      .subscribe({
        next: (response) => {
          console.log('Login success:', response);
          this.router.navigate(['/home']);
        },
        error: (err) => {
          console.error('Login failed', err);
          alert('Invalid username or password');
        }
      });

}

loginForm = new FormGroup({
    userName: new FormControl('',[Validators.required]),
    password: new FormControl('',[Validators.required])
  });
goToSignup(){
this.router.navigate(['/signup'])
}
}
