import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, Notification } from '../../services/notification.service';

interface NotificationWithId extends Notification {
  id: number;
}

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css']
})
export class NotificationComponent implements OnInit {
  notifications: NotificationWithId[] = [];
  
  constructor(private notificationService: NotificationService) {}
  
  ngOnInit(): void {
    this.notificationService.notifications$.subscribe(notification => {
      this.addNotification(notification);
    });
  }
  
  addNotification(notification: Notification): void {
    const id = Date.now();
    const notificationWithId: NotificationWithId = { ...notification, id };
    
    this.notifications.push(notificationWithId);
    
    // Auto remove after duration
    setTimeout(() => {
      this.removeNotification(id);
    }, notification.duration || 3000);
  }
  
  removeNotification(id: number): void {
    this.notifications = this.notifications.filter(n => n.id !== id);
  }
  
  getNotificationClass(type: string): string {
    switch (type) {
      case 'success':
        return 'notification-success';
      case 'error':
        return 'notification-error';
      case 'warning':
        return 'notification-warning';
      case 'info':
        return 'notification-info';
      default:
        return 'notification-success';
    }
  }
  
  getIcon(type: string): string {
    switch (type) {
      case 'success':
        return 'fas fa-check-circle';
      case 'error':
        return 'fas fa-exclamation-circle';
      case 'warning':
        return 'fas fa-exclamation-triangle';
      case 'info':
        return 'fas fa-info-circle';
      default:
        return 'fas fa-check-circle';
    }
  }
}
