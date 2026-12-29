import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Data, DEPTS, STATUS } from '../../core/services/employee.service';
@Component({ selector: 'app-edit', imports: [FormsModule, RouterLink], template: `
<h1>{{ e.id ? 'Edit' : 'Add' }} employee</h1>
<form class="card" #f="ngForm" (ngSubmit)="save()" (input)="dirty = true" (change)="dirty = true">
  <label>Name<input name="name" [(ngModel)]="e.name" required></label>
  <label>Email<input name="email" type="email" [(ngModel)]="e.email" required email></label>
  <label>Title<input name="title" [(ngModel)]="e.title" required></label>
  <label>Salary<input name="salary" type="number" min="1" [(ngModel)]="e.salary" required></label>
  <label>Department<select name="department" [(ngModel)]="e.department">@for (d of depts; track d) { <option>{{ d }}</option> }</select></label>
  <label>Status<select name="status" [(ngModel)]="e.status">@for (s of status; track s) { <option>{{ s }}</option> }</select></label>
  <button [disabled]="f.invalid || e.salary <= 0">Save</button> <a class="btn" routerLink="/admin/employees">Cancel</a>
</form>` })
export class Edit {
  private data = inject(Data); private router = inject(Router);
  depts = DEPTS; status = STATUS; dirty = false;
  e = { ...(this.data.find(Number(inject(ActivatedRoute).snapshot.paramMap.get('id'))) ??
    { id: 0, name: '', email: '', title: '', salary: 30000, department: DEPTS[0], status: STATUS[0] }) };
  save() { this.data.save(this.e); this.dirty = false; this.router.navigateByUrl('/admin/employees'); }
}
