import { Injectable } from '@angular/core';
import { Task } from '../task.interface';
import { Observable } from 'rxjs';
// Usamos el inicializador nativo de Firebase para asegurar que no vaya vacío
import { getFirestore, collection, addDoc, doc, deleteDoc, updateDoc, onSnapshot } from 'firebase/firestore';
import { initializeApp, getApp, getApps } from 'firebase/app';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  // Aseguramos la inicialización de la app y del objeto Firestore nativo
  private app = getApps().length === 0 ? initializeApp(environment.firebase) : getApp();
  private firestore = getFirestore(this.app);

  // LEER
  getTasks(): Observable<Task[]> {
    return new Observable<Task[]>(subscriber => {
      const tasksCollection = collection(this.firestore, 'tareas');
      
      const unsubscribe = onSnapshot(tasksCollection, (snapshot) => {
        const tasks: Task[] = [];
        snapshot.forEach((doc) => {
          tasks.push({ id: doc.id, ...doc.data() } as Task);
        });
        subscriber.next(tasks);
      }, (error) => {
        subscriber.error(error);
      });

      return () => unsubscribe();
    });
  }

  // CREAR
  addTask(task: Task) {
    const tasksCollection = collection(this.firestore, 'tareas');
    return addDoc(tasksCollection, {
      titulo: task.titulo,
      descripcion: task.descripcion
    });
  }

  // ELIMINAR
  deleteTask(id: string) {
    const taskDocRef = doc(this.firestore, 'tareas', id);
    return deleteDoc(taskDocRef);
  }

  // ACTUALIZAR
  updateTask(task: Task) {
    if (!task.id) return Promise.reject('ID no encontrado');
    const taskDocRef = doc(this.firestore, 'tareas', task.id);
    return updateDoc(taskDocRef, { 
      titulo: task.titulo, 
      descripcion: task.descripcion 
    });
  }
}