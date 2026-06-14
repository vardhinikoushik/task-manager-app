import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { Task } from '../../models/task';
import { Router } from '@angular/router';
import { TaskFormComponent } from '../task-form-component/task-form-component';

@Component({
  selector: 'app-task-list-component',
  standalone: true,
  imports: [],
  templateUrl: './task-list-component.html',
  styleUrl: './task-list-component.css',
})
export class TaskListComponent implements OnInit {
  errorMsg: string = '';
  tasks: Task[] = [];

  constructor(
    private taskService: TaskService,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getAllTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMsg = 'Failed to load tasks.' + err.errorMessage;
        this.cdr.detectChanges();
      },
    });
  }

  newTask(): void {
    this.router.navigate(['/tasks/new']);
  }

  editTask(id: number): void {
    this.router.navigate(['/tasks/edit', id]);
  }

  deleteTask(id: number): void {
    const confirm = window.confirm('Are you sure you want to delete this task?');
    if (confirm) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.loadTasks();
        },
        error: (err) => {
          alert('Failed to delete task.' + err.errorMessage);
        },
      });
    }
  }
}
