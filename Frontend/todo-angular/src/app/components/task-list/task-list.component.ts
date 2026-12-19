import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { SaveTodoTask, TodoTask } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { TaskFormComponent } from '../task-form/task-form.component';
import { TaskItemComponent } from '../task-item/task-item.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskFormComponent, TaskItemComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css',
})
export class TaskListComponent implements OnInit {
  private readonly taskService = inject(TaskService);
  private readonly route = inject(ActivatedRoute);

  tasks: TodoTask[] = [];
  allTasksCount = 0;
  pendingCount = 0;
  completedCount = 0;

  get completionPercent(): number {
    if (this.allTasksCount === 0) return 0;
    return Math.round((this.completedCount / this.allTasksCount) * 100);
  }

  selectedFilter: 'all' | 'pending' | 'completed' = 'all';
  selectedSort: 'newest' | 'oldest' | 'title-asc' | 'title-desc' = 'newest';
  searchQuery = '';
  editingTask: TodoTask | null = null;

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  ngOnInit(): void {
    const statusParam = this.route.snapshot.queryParamMap.get('status');
    if (statusParam === 'pending' || statusParam === 'completed' || statusParam === 'all') {
      this.selectedFilter = statusParam;
    }

    this.loadTasks();
    this.refreshCounts();
  }

  loadTasks(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.taskService.getTasks(this.searchQuery, this.selectedFilter).subscribe({
      next: (data) => {
        this.tasks = this.sortTasks(data);
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage =
          'Could not connect to the Web API. Make sure TodoAPI is running at http://localhost:5100.';
        this.isLoading = false;
      },
    });
  }

  onSortChange(): void {
    this.tasks = this.sortTasks([...this.tasks]);
  }

  private sortTasks(list: TodoTask[]): TodoTask[] {
    switch (this.selectedSort) {
      case 'oldest':
        return list.sort(
          (a, b) => new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime()
        );
      case 'title-asc':
        return list.sort((a, b) => a.title.localeCompare(b.title));
      case 'title-desc':
        return list.sort((a, b) => b.title.localeCompare(a.title));
      case 'newest':
      default:
        return list.sort(
          (a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime()
        );
    }
  }

  refreshCounts(): void {
    this.taskService.getTasks().subscribe({
      next: (all) => {
        this.allTasksCount = all.length;
        this.completedCount = all.filter((t) => t.isCompleted).length;
        this.pendingCount = this.allTasksCount - this.completedCount;
      },
    });
  }

  onSaveTask(event: { id?: number; data: SaveTodoTask }): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (event.id) {
      this.taskService.updateTask(event.id, event.data).subscribe({
        next: () => {
          this.editingTask = null;
          this.showSuccess('Task updated successfully.');
          this.loadTasks();
          this.refreshCounts();
        },
        error: () => {
          this.errorMessage = 'Failed to update the task. Please try again.';
        },
      });
    } else {
      this.taskService.createTask(event.data).subscribe({
        next: () => {
          this.showSuccess('Task added successfully.');
          this.loadTasks();
          this.refreshCounts();
        },
        error: () => {
          this.errorMessage = 'Failed to add the task. Please try again.';
        },
      });
    }
  }

  onToggleComplete(task: TodoTask): void {
    const updated: SaveTodoTask = {
      title: task.title,
      description: task.description ?? null,
      isCompleted: !task.isCompleted,
    };

    this.taskService.updateTask(task.id, updated).subscribe({
      next: () => {
        this.loadTasks();
        this.refreshCounts();
      },
      error: () => {
        this.errorMessage = 'Failed to update task status.';
      },
    });
  }

  onEditTask(task: TodoTask): void {
    this.editingTask = { ...task };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onCancelEdit(): void {
    this.editingTask = null;
  }

  onDeleteTask(id: number): void {
    const confirmed = window.confirm('Are you sure you want to delete this task?');
    if (!confirmed) return;

    this.taskService.deleteTask(id).subscribe({
      next: () => {
        if (this.editingTask?.id === id) {
          this.editingTask = null;
        }
        this.showSuccess('Task deleted successfully.');
        this.loadTasks();
        this.refreshCounts();
      },
      error: () => {
        this.errorMessage = 'Failed to delete the task.';
      },
    });
  }

  onFilterChange(): void {
    this.loadTasks();
  }

  onSearchChange(): void {
    this.loadTasks();
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.loadTasks();
  }

  private showSuccess(message: string): void {
    this.successMessage = message;
    setTimeout(() => {
      if (this.successMessage === message) {
        this.successMessage = '';
      }
    }, 3000);
  }
}
