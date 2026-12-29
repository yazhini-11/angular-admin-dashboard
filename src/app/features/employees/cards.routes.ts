import { Component, inject } from '@angular/core';
import { Routes } from '@angular/router';
import { Data } from '../../core/services/employee.service';
@Component({ selector: 'app-cards', template: `<h1>Employee cards</h1><div class="idgrid">
@for (e of data.list(); track e.id) { <div class="card id"><div class="band">TeamX</div><i class="face">{{ e.name[0] }}</i><h3>{{ e.name }}</h3><p>{{ e.title }}<br>{{ e.department }}</p><p>TX-{{ e.id }} · {{ e.status }}<br>₹{{ e.salary }}</p></div> }</div>` })
class Cards { data = inject(Data); }
export const routes: Routes = [{ path: '', component: Cards }];
