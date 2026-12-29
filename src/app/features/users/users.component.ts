import { Component, inject } from '@angular/core';
import { Data } from '../../core/services/employee.service';
@Component({ selector: 'app-users', template: `<h1>User management</h1><div class="card wrap"><table><tr><th>Name</th><th>Email</th><th>Role</th></tr>
@for (e of data.list().slice(0, 8); track e.id) { <tr><td>{{ e.name }}</td><td>{{ e.email }}</td><td><select aria-label="Role"><option>Employee</option><option>Admin</option></select></td></tr> }
</table></div>` })
export class Users { data = inject(Data); }
