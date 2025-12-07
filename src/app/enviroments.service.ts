import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EnviromentsService {
  readonly apiUrl = 'http://localhost:8080'; // URL do backend local

  getApiUrl(): string {
    return this.apiUrl;
  }
}
