import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../core/services/auth.service';
import { Data } from '../../core/services/employee.service';
@Component({ selector: 'app-login', template: `
<main class="land"><div class="logo"><div class="mark"><i></i><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="17" r="6"/><path d="M13 36c0-7 5-11 11-11s11 4 11 11"/><circle cx="10" cy="22" r="3.5"/><circle cx="38" cy="22" r="3.5"/></svg></div><strong>TeamX<small>Employee Dashboard</small></strong></div><h1>Every employee<br>is our asset.</h1>
<p>Add, find and manage your team.</p><div class="hero team"><h2>Know your team at a glance</h2><div class="belt">
  @for (e of people; track $index) { <span><i class="av">{{ e.name[0] }}</i><span>{{ e.name }}<small>{{ e.title }}</small></span></span> }
</div></div>
<div class="roles"><button (click)="login('Admin')">🛡️ Admin</button><button (click)="login('Employee')">👤 Employee</button></div></main>` })
export class Login {
  private auth = inject(Auth); private router = inject(Router);
  private list = inject(Data).list().slice(0, 8);
  people = [...this.list, ...this.list];
  login(role: 'Admin' | 'Employee') { this.auth.role.set(role); this.router.navigateByUrl('/admin'); }
}
