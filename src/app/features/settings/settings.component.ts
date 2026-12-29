import { Component, signal } from '@angular/core';
@Component({ selector: 'app-settings', template: `<h1>Application settings</h1><div class="card">
<button (click)="toggle()">{{ calm() ? 'Turn animations on' : 'Turn animations off' }}</button></div>` })
export class Settings {
  calm = signal(document.body.classList.contains('calm'));
  toggle() { this.calm.set(document.body.classList.toggle('calm')); }
}
