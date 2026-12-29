import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Auth } from '../../core/services/auth.service';
import { Data } from '../../core/services/employee.service';
@Component({ selector: 'app-details', imports: [RouterLink], template: `
@if (e) { <div class="card"><h1>{{ e.name }}</h1><p>ID: {{ e.id }}</p><p>{{ e.email }}</p><p>{{ e.title }} · {{ e.department }}</p><p>{{ e.status }}</p>
  @if (auth.isAdmin()) { <p>Salary: ₹{{ e.salary }}</p> }</div> } @else { <h1>Employee not found</h1> }
<a class="btn" routerLink="/admin/employees">Back</a>` })
export class Details {
  auth = inject(Auth);
  e = inject(Data).find(Number(inject(ActivatedRoute).snapshot.paramMap.get('id')));
}
