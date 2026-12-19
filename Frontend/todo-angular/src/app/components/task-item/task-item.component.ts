import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { TodoTask } from '../../models/task.model';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './task-item.component.html',
  styleUrl: './task-item.component.css',
})
export class TaskItemComponent {
  @Input({ required: true }) task!: TodoTask;
  @Output() toggleComplete = new EventEmitter<TodoTask>();
  @Output() editTask = new EventEmitter<TodoTask>();
  @Output() deleteTask = new EventEmitter<number>();

  onToggle(): void {
    this.toggleComplete.emit(this.task);
  }

  onEdit(): void {
    this.editTask.emit(this.task);
  }

  onDelete(): void {
    this.deleteTask.emit(this.task.id);
  }
}
