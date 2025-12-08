import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface DialogOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
}

export interface DialogResult {
  confirmed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DialogService {
  private dialogSubject = new Subject<DialogOptions>();
  
  dialog$ = this.dialogSubject.asObservable();
  
  private resolveDialog!: (result: DialogResult) => void;
  
  confirm(options: DialogOptions): Promise<DialogResult> {
    return new Promise((resolve) => {
      this.resolveDialog = resolve;
      this.dialogSubject.next(options);
    });
  }
  
  confirmDelete(itemName: string): Promise<DialogResult> {
    return this.confirm({
      title: 'Confirmar Exclusão',
      message: `Tem certeza que deseja excluir "${itemName}" do carrinho?`,
      confirmText: 'Sim, excluir',
      cancelText: 'Cancelar',
      type: 'danger'
    });
  }
  
  resolve(confirmed: boolean): void {
    if (this.resolveDialog) {
      this.resolveDialog({ confirmed });
    }
  }
}
