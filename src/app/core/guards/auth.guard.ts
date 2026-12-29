import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth.service';
export const authGuard: CanActivateFn = () => inject(Auth).role() ? true : inject(Router).parseUrl('/login');
