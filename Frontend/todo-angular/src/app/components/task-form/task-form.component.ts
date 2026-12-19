import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SaveTodoTask, TodoTask } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css',
})
export class TaskFormComponent implements OnChanges {
  @Input() editingTask: TodoTask | null = null;
  @Output() saveTask = new EventEmitter<{ id?: number; data: SaveTodoTask }>();
  @Output() cancelEdit = new EventEmitter<void>();

  title = '';
  description = '';
  status: 'pending' | 'completed' = 'pending';
  errorMessage = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editingTask']) {
      if (this.editingTask) {
        this.title = this.editingTask.title;
        this.description = this.editingTask.description ?? '';
        this.status = this.editingTask.isCompleted ? 'completed' : 'pending';
      } else {
        this.resetForm();
      }
      this.errorMessage = '';
    }
  }

  onSubmit(): void {
    const trimmedTitle = this.title.trim();
    const trimmedDescription = this.description.trim();

    if (!trimmedTitle) {
      this.errorMessage = 'Task title is required.';
      return;
    }

    if (trimmedTitle.length > 100) {
      this.errorMessage = 'Title cannot exceed 100 characters.';
      return;
    }

    if (trimmedDescription.length > 500) {
      this.errorMessage = 'Description cannot exceed 500 characters.';
      return;
    }

    this.errorMessage = '';

    this.saveTask.emit({
      id: this.editingTask?.id,
      data: {
        title: trimmedTitle,
        description: trimmedDescription || null,
        isCompleted: this.status === 'completed',
      },
    });

    if (!this.editingTask) {
      this.resetForm();
    }
  }

  onCancel(): void {
    this.resetForm();
    this.cancelEdit.emit();
  }

  private resetForm(): void {
    this.title = '';
    this.description = '';
    this.status = 'pending';
    this.errorMessage = '';
  }
}
