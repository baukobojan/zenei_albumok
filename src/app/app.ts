/*
* File: app.ts
* Author: Baukó Boján
* Copyright: 2026, Baukó Boján
* Group: Szoft II-E
* Date: 2026-12-09
* Github: https://github.com/baukobojan
* Licenc: MIT
*/

import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('zenei_albumok');
}
