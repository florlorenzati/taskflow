// tarea-list.component.ts

import { Component, OnInit, signal } from '@angular/core';
import { TareaService } from '../tarea.service';
import { Tarea } from '../tarea.model';

@Component({
  selector: 'app-tarea-list',
  templateUrl: './tarea-list.component.html',
  styleUrl: './tarea-list.component.css',
})
export class TareaListComponent implements OnInit {
  tareas = signal<Tarea[]>([]);

  constructor(private tareaService: TareaService) {}

  ngOnInit(): void {
    this.tareaService.getTareas().subscribe({
      next: (data) => this.tareas.set(data),
      error: () => alert('No se pudo obtener la lista de tareas'),
    });
  }
}
