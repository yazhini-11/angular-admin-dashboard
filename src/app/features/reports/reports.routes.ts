import { Component, inject } from '@angular/core';
import { Routes } from '@angular/router';
import { Data, DEPTS } from '../../core/services/employee.service';
@Component({ selector: 'app-reports', template: `<h1>Reports</h1><div class="card"><h3>Salary by department</h3>
@for (d of depts; track d) { <p>{{ d }}: ₹{{ total(d) }}</p> }</div>` })
class Reports { data = inject(Data); depts = DEPTS;
  total(d: string) { return this.data.list().filter(e => e.department === d).reduce((s, e) => s + e.salary, 0); } }
export const routes: Routes = [{ path: '', component: Reports }];
