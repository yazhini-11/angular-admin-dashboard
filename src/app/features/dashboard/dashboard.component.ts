import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../../core/services/auth.service';
import { Data, DEPTS, STATUS } from '../../core/services/employee.service';
@Component({ selector: 'app-dashboard', imports: [RouterLink], template: `
@if (auth.isAdmin()) {
  <h1>Team overview</h1>
  <div class="grid"><div class="card">Employees<b>{{ data.list().length }}</b></div><div class="card">Total salary<b>₹{{ total() }}</b></div>
    @for (s of status; track s) { <div class="card">{{ s }}<b>{{ count('status', s) }}</b></div> }</div>
  <div class="card"><h3>Departments (click to filter)</h3>
    @for (d of depts; track d) { <a class="bar" routerLink="../employees" [queryParams]="{ department: d }">{{ d }}: {{ count('department', d) }}<i [style.width.%]="count('department', d) * 100 / (data.list().length || 1)"></i></a> }</div>
  <div class="card"><h3>Leave requests</h3>
    @for (id of data.leaves(); track id) { <p>{{ data.find(id)?.name }} <button (click)="data.decide(id, true)">Approve</button> <button (click)="data.decide(id, false)">Reject</button></p> } @empty { <p>No pending requests.</p> }</div>
} @else { @if (data.find(101); as me) {
  <h1>Hi, {{ me.name }}</h1>
  <div class="card"><p>{{ me.title }} · {{ me.department }}</p><p>Status: {{ me.status }}</p><p>My salary: ₹{{ me.salary }}</p>
    @if (data.leaves().includes(me.id)) { <p>Leave request waiting for approval.</p> } @else if (me.status !== 'On Leave') { <button (click)="apply()">Request leave</button> }</div>
} }` })
export class Dashboard {
  auth = inject(Auth); data = inject(Data); depts = DEPTS; status = STATUS;
  count(k: 'department' | 'status', v: string) { return this.data.list().filter(e => e[k] === v).length; }
  total() { return this.data.list().reduce((s, e) => s + e.salary, 0).toLocaleString('en-IN'); }
  apply() { this.data.leaves.update(l => [...l, 101]); }
}
