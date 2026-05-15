import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from './services/task.service';
import { Task } from './task.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './app.component.html', // <-- Asegúrate que tenga el .component
  styleUrl: './app.component.css'       // <-- Asegúrate que tenga el .component
})
export class App implements OnInit {
  // 1. Inyectamos el servicio que creamos antes
  private taskService = inject(TaskService);
  
  // 2. Variables para manejar los datos
  listaTareas: Task[] = [];
  nuevaTarea: Task = { titulo: '', descripcion: '' };
  editando: boolean = false;

  ngOnInit() {
    // 3. Al iniciar, nos suscribimos a Firebase para recibir las tareas en tiempo real
    this.taskService.getTasks().subscribe(res => {
      this.listaTareas = res;
    });
  }

  // 4. Función para Guardar o Actualizar
  async guardar() {
    if (this.nuevaTarea.titulo === '' || this.nuevaTarea.descripcion === '') {
      alert('Por favor, llena todos los campos');
      return;
    }

    if (this.editando) {
      await this.taskService.updateTask(this.nuevaTarea);
      this.editando = false;
    } else {
      await this.taskService.addTask(this.nuevaTarea);
    }
    
    // Limpiar el formulario
    this.nuevaTarea = { titulo: '', descripcion: '' };
  }

  // 5. Función para preparar la edición
  editar(tarea: Task) {
    this.nuevaTarea = { ...tarea };
    this.editando = true;
  }

  // 6. Función para eliminar
  async eliminar(id: any) {
    if(confirm('¿Estás seguro de eliminar esta tarea?')) {
      await this.taskService.deleteTask(id);
    }
  }
}
