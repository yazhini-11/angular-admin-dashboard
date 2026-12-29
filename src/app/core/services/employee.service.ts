import { Injectable, signal } from '@angular/core';
export interface Employee { id: number; name: string; email: string; department: string; title: string; status: string; salary: number; }
export const DEPTS = ['Engineering', 'Human Resources', 'Marketing', 'Support'];
export const STATUS = ['Active', 'On Leave', 'Inactive'];
const TITLES = ['Developer', 'HR Executive', 'Marketing Executive', 'Support Engineer'];
const NAMES = 'Asha Raman,Vikram Iyer,Meena Kumar,Rahul Das,Divya Nair,Karthik S,Priya Sharma,Arun Prakash,Sneha Reddy,Mohammed Irfan,Lakshmi Menon,Suresh Babu,Anitha Raj,Deepak Verma,Kavya Pillai,Naveen Kumar,Pooja Singh,Ramesh Gupta,Swathi Krishnan,Ajay Thomas'.split(',');

@Injectable({ providedIn: 'root' })
export class Data {
  list = signal<Employee[]>(NAMES.map((name, i) => ({ id: 101 + i, name, email: name.split(' ')[0].toLowerCase() + '@example.com',
    department: DEPTS[i % 4], title: TITLES[i % 4], status: STATUS[i % 3], salary: 30000 + (i % 8) * 5000 })));
  leaves = signal<number[]>([]);
  find(id: number) { return this.list().find(e => e.id === id); }
  save(e: Employee) {
    const id = e.id || Math.max(100, ...this.list().map(x => x.id)) + 1;
    this.list.update(l => e.id ? l.map(x => x.id === id ? e : x) : [...l, { ...e, id }]);
  }
  remove(id: number) { this.list.update(l => l.filter(e => e.id !== id)); }
  decide(id: number, ok: boolean) {
    const e = this.find(id);
    if (ok && e) this.save({ ...e, status: 'On Leave' });
    this.leaves.update(l => l.filter(x => x !== id));
  }
}

