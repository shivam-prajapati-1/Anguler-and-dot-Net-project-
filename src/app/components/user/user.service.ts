import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  id?: number;
  name: string;
  email: string;
  mobile?: string;
//   password?: string;
  image?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'https://localhost:7094/api/Users'; // Replace with your API endpoint

  constructor(private http: HttpClient) {}

  // Get all users
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  // Add new user
  addUser(userData: FormData): Observable<User> {
    return this.http.post<User>(this.apiUrl, userData);
  }

  // Update existing user
  updateUser(userData: FormData): Observable<User> {
    return this.http.put<User>(this.apiUrl, userData);
  }

  // Delete user by ID
  deleteUser(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${userId}`);
  }
}
