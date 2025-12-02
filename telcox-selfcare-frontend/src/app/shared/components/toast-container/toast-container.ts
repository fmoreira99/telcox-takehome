import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ToastService, Toast } from '../../services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast-container.html',
  styleUrl: './toast-container.scss'
})
export class ToastContainerComponent {
  constructor(readonly toastService: ToastService) {}

  trackById(_: number, toast: Toast) {
    return toast.id;
  }
}
