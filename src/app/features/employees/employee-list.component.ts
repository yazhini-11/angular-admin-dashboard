import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Auth } from '../../core/services/auth.service';
import { Data, DEPTS } from '../../core/services/employee.service';
@Component({ selector: 'app-employees', imports: [RouterLink], template: `
<h1>Employees</h1>
<input placeholder="Search by name" aria-label="Search" #q (input)="search = q.value">
<select aria-label="Department" #d (change)="filter(d.value)"><option value="">All departments</option>
  @for (x of depts; track x) { <option [value]="x" [selected]="x === params().get('department')">{{ x }}</option> }</select>
@if (auth.isAdmin()) { <a class="btn" routerLink="new">Add employee</a> }
<div class="card wrap"><table><tr><th>Name</th><th>Department</th><th>Title</th><th>Status</th><th>Actions</th></tr>
  @for (e of rows(); track e.id) { <tr><td>{{ e.name }}</td><td>{{ e.department }}</td><td>{{ e.title }}</td><td>{{ e.status }}</td>
    <td><a class="btn" [routerLink]="[e.id]">View</a>
      @if (auth.isAdmin()) { <a class="btn" [routerLink]="[e.id, 'edit']">Edit</a> <button class="del" (click)="remove(e.id)">Delete</button> }</td></tr> }
</table></div>` })
export class Employees {
  auth = inject(Auth); data = inject(Data); depts = DEPTS; search = '';
  private route = inject(ActivatedRoute); private router = inject(Router);
  params = toSignal(this.route.queryParamMap, { requireSync: true });
  rows() { const d = this.params().get('department');
    return this.data.list().filter(e => (!d || e.department === d) && e.name.toLowerCase().includes(this.search.toLowerCase())); }
  filter(department: string) { this.router.navigate([], { relativeTo: this.route, queryParams: { department: department || null } }); }
  remove(id: number) { if (confirm('Delete this employee?')) this.data.remove(id); }
}
