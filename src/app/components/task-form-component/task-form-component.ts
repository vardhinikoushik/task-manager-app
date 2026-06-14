import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Task, ALL_TASK_STATUSES, ALL_TASK_PRIORITIES } from '../../models/task';
import { TaskService } from '../../services/task-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-form-component',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './task-form-component.html',
  styleUrl: './task-form-component.css',
})
export class TaskFormComponent implements OnInit {
  task: Task = {
    id: 0,
    name: '',
    description: '',
    dueBy: new Date().toISOString().split('T')[0],
    priority: 'low',
    status: 'todo',
  };

  isEdit: boolean = false;
  statusOptions = [...ALL_TASK_STATUSES];
  priorityOptions = [...ALL_TASK_PRIORITIES];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;

      this.taskService.getById(+id).subscribe({
        next: (data) => {
          this.task = data;
          this.cdr.detectChanges();
        },
        error: (err) => alert('Failed to load task'),
      });
    }
  }

  saveTask(): void {}

  cancel(): void {
    this.router.navigate(['/tasks']);
  }
}
