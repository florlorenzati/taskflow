// tarea-list.component.ts

import { Component, OnInit, signal } from '@angular/core';
import { TareaService } from '../tarea.service';

@Component({
  selector: 'app-tarea-list',
  templateUrl: './tarea-list.component.html',
})
export class TareaListComponent implements OnInit {
  tareas = signal<any[]>([]);

  constructor(private tareaService: TareaService) {}

  ngOnInit(): void {
    this.tareaService.getTareas().subscribe((data) => {
      this.tareas.set(data);
    });
  }
}
