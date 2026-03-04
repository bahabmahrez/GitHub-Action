import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/User';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  baseURL = "http://localhost:8081/user";

  constructor(private http: HttpClient) { }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseURL}/all`);
  }

  addUser(firstName: string, lastName: string): Observable<User> {
    return this.http.post<User>(`${this.baseURL}/add`, {
      firstName,
      lastName
    });
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.baseURL}/delete/${id}`);
  }
}
