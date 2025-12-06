import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EnviromentsService {
  readonly apiUrl = 'http://localhost:8080/api'; // URL para desenvolvimento

  getApiUrl(): string {
    return this.apiUrl;
  }
}
