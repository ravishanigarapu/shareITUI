import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegistarserviceService {
private baseUrl = 'http://localhost:8080/user'; 
  constructor(private http : HttpClient) { }
  
  saveUserDetails(userdetails: any): Observable<any> {
      return this.http.post(`${this.baseUrl}/save`, userdetails);
    }
}
