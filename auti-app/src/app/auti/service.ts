import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AutiService {

  constructor(private http: HttpClient) {}

  getAuti() {
    return this.http.get('http://localhost:3000/auti');
  }
}