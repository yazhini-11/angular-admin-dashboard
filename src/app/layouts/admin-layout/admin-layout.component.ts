import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Auth } from '../../core/services/auth.service';
@Component({ selector: 'app-layout', imports: [RouterOutlet, RouterLink, RouterLinkActive], template: `
<div id="app">
  <nav><div class="logo"><div class="mark"><i></i><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="17" r="6"/><path d="M13 36c0-7 5-11 11-11s11 4 11 11"/><circle cx="10" cy="22" r="3.5"/><circle cx="38" cy="22" r="3.5"/></svg></div><strong>TeamX<small>Employee Dashboard</small></strong></div>
    <a routerLink="dashboard" routerLinkActive="on">Dashboard</a>
    <a routerLink="employees" routerLinkActive="on">Employees</a>
    @if (auth.isAdmin()) { <a routerLink="cards" routerLinkActive="on">Employee cards</a> <a routerLink="reports" routerLinkActive="on">Reports</a> }
  </nav>
  <div class="body"><header><b>Welcome, {{ auth.role() }}</b><button (click)="logout()">Log out</button></header><main><router-outlet /></main></div>
</div>` })
export class Layout {
  auth = inject(Auth); private router = inject(Router);
  async logout() { if (await this.router.navigateByUrl('/login')) this.auth.role.set(null); }
}
