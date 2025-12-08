import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogService, DialogOptions } from '../../services/dialog.service';

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.css']
})
export class DialogComponent implements OnInit {
  isVisible = false;
  currentDialog: DialogOptions | null = null;
  
  constructor(private dialogService: DialogService) {}
  
  ngOnInit(): void {
    this.dialogService.dialog$.subscribe(dialog => {
      this.showDialog(dialog);
    });
  }
  
  showDialog(options: DialogOptions): void {
    this.currentDialog = options;
    this.isVisible = true;
    
    // Focus no botão de cancelar por segurança
    setTimeout(() => {
      const cancelButton = document.querySelector('.btn-cancel') as HTMLButtonElement;
      if (cancelButton) {
        cancelButton.focus();
      }
    });
  }
  
  hideDialog(): void {
    this.isVisible = false;
    setTimeout(() => {
      this.currentDialog = null;
    }, 300);
  }
  
  onConfirm(): void {
    this.dialogService.resolve(true);
    this.hideDialog();
  }
  
  onCancel(): void {
    this.dialogService.resolve(false);
    this.hideDialog();
  }
  
  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onCancel();
    }
  }
  
  getDialogClass(): string {
    if (!this.currentDialog) return '';
    
    switch (this.currentDialog.type) {
      case 'danger':
        return 'dialog-danger';
      case 'warning':
        return 'dialog-warning';
      case 'info':
        return 'dialog-info';
      default:
        return 'dialog-default';
    }
  }
  
  getConfirmButtonClass(): string {
    if (!this.currentDialog) return 'btn-primary';
    
    switch (this.currentDialog.type) {
      case 'danger':
        return 'btn-danger';
      case 'warning':
        return 'btn-warning';
      case 'info':
        return 'btn-info';
      default:
        return 'btn-primary';
    }
  }
  
  getIcon(): string {
    if (!this.currentDialog) return 'fas fa-info-circle';
    
    switch (this.currentDialog.type) {
      case 'danger':
        return 'fas fa-exclamation-triangle';
      case 'warning':
        return 'fas fa-exclamation-triangle';
      case 'info':
        return 'fas fa-info-circle';
      default:
        return 'fas fa-info-circle';
    }
  }
}
