import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({ selector: 'app-not-found', imports: [RouterLink], template: `<main class="land"><h1>404: Page not found</h1><a class="btn" routerLink="/login">Go to login</a></main>` })
export class NotFound {}
