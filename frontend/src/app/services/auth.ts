import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  constructor(private http: HttpClient, private route: Router) { }

  login(email: string, password: string) {
    let body = { email, password }
    return this.http.post(`${environment.apiUrl}/auth/login`, body)

  }

  logout() {
    localStorage.removeItem('token');
    this.route.navigate(['/'])
  }

  isLoggedIn(): boolean {
    if (localStorage.getItem('token')) {
      return true;
    } else {
      return !!localStorage.getItem('token')

    }
  }
  getToken() : string | null{
    return localStorage.getItem('token')
  }

}
