import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth.service';
export const roleGuard: CanActivateFn = () => inject(Auth).isAdmin() ? true : inject(Router).parseUrl('/admin/dashboard');
