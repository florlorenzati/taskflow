import { Component, signal } from '@angular/core';
import { TareaListComponent } from './tarea-list/tarea-list.component';

@Component({
  selector: 'app-root',
  imports: [TareaListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('tarea-app');
}
