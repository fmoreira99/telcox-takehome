import { Injectable, effect, signal } from '@angular/core';

export type ToastType = 'info' | 'success' | 'warning' | 'error';

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
  timeout: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly toasts = signal<Toast[]>([]);
  readonly toastList = this.toasts.asReadonly();

  private nextId = 1;

  constructor() {

    effect(() => {
      const now = Date.now();
      this.toasts().forEach((toast) => {
        if (toast.timeout < now) {
          this.dismiss(toast.id);
        }
      });
    });
  }

  info(message: string, durationMs = 3500) {
    this.pushToast('info', message, durationMs);
  }

  success(message: string, durationMs = 3500) {
    this.pushToast('success', message, durationMs);
  }

  warning(message: string, durationMs = 4500) {
    this.pushToast('warning', message, durationMs);
  }

  error(message: string, durationMs = 5000) {
    this.pushToast('error', message, durationMs);
  }

  dismiss(id: number) {
    this.toasts.update((current) => current.filter((t) => t.id !== id));
  }

  private pushToast(type: ToastType, message: string, durationMs: number) {
    const id = this.nextId++;
    const timeout = Date.now() + durationMs;
    this.toasts.update((current) => [...current, { id, message, type, timeout }]);
    setTimeout(() => this.dismiss(id), durationMs);
  }
}
