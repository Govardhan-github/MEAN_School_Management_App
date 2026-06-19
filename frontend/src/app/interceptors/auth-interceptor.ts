import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(Auth);
  const router = inject(Router);
  const authToken = authService.getToken();
  if(authToken){
    const clonedReq = req.clone({
      headers : req.headers.set('Authoriation' , `Bearer ${authToken}`)
    })
    return next(clonedReq)
  }


  return next(req);
};
