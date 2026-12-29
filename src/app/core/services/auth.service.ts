import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Auth {
  role = signal<'Admin' | 'Employee' | null>(null);
  isAdmin() { return this.role() === 'Admin'; }
}
