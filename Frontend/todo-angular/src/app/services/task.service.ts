import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SaveTodoTask, TodoTask } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:5100/api/tasks';

  getTasks(search?: string, status?: 'all' | 'pending' | 'completed'): Observable<TodoTask[]> {
    let params = new HttpParams();

    if (search && search.trim()) {
      params = params.set('search', search.trim());
    }

    if (status && status !== 'all') {
      params = params.set('status', status);
    }

    return this.http.get<TodoTask[]>(this.apiUrl, { params });
  }

  getTaskById(id: number): Observable<TodoTask> {
    return this.http.get<TodoTask>(`${this.apiUrl}/${id}`);
  }

  createTask(task: SaveTodoTask): Observable<TodoTask> {
    return this.http.post<TodoTask>(this.apiUrl, task);
  }

  updateTask(id: number, task: SaveTodoTask): Observable<TodoTask> {
    return this.http.put<TodoTask>(`${this.apiUrl}/${id}`, task);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
