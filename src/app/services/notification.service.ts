import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface Notification {
  id?: number;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationSubject = new Subject<Notification>();
  
  notifications$ = this.notificationSubject.asObservable();
  
  show(message: string, type: 'success' | 'error' | 'warning' | 'info' = 'success', duration: number = 3000): void {
    this.notificationSubject.next({ message, type, duration });
  }
  
  success(message: string, duration?: number): void {
    this.show(message, 'success', duration);
  }
  
  error(message: string, duration?: number): void {
    this.show(message, 'error', duration);
  }
  
  warning(message: string, duration?: number): void {
    this.show(message, 'warning', duration);
  }
  
  info(message: string, duration?: number): void {
    this.show(message, 'info', duration);
  }
}
