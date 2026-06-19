import { Component } from '@angular/core';
import { Auth } from '../services/auth';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from "../../../node_modules/@angular/common/common_module.d-Cpp8wYHt";
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  loginForm : FormGroup;
  constructor(private apiService : Auth,private fb: FormBuilder,private router : Router){
    this.loginForm = this.fb.group({
      email : ['',Validators.required,Validators.email],
      password : ['',Validators.required,]
    })
  }

  submitLogin(){
    this.apiService.login(this.loginForm.value.email,this.loginForm.value.password).subscribe({
      next : (response  :any) => {
          if(response && response['status'] === 'Y'){
            const token  = response.token;
            if(token){
              localStorage.setItem("token",token);
              localStorage.setItem("user",JSON.stringify(response?.user));
              this.router.navigate(['/dashboard'])

            }

          }
      },
    })
  }
}
