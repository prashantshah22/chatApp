import { HttpClient } from '@angular/common/http';
<<<<<<< HEAD
import { inject, Injectable, signal } from '@angular/core';
=======
import { inject, Injectable } from '@angular/core';
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
import { ApiResponse } from '../models/api-response';
import { Observable, tap } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = 'http://localhost:5000/api/account';
  private httpClient = inject(HttpClient);
  private token = 'token';
<<<<<<< HEAD
  isLoading = signal(false);
=======
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
  register(data: FormData): Observable<ApiResponse<string>> {
    return this.httpClient
      .post<ApiResponse<string>>(`${this.baseUrl}/register`, data)
      .pipe(tap((response) => localStorage.setItem(this.token, response.data)));
  }
  login(email: string, password: string): Observable<ApiResponse<string>> {
    return this.httpClient
      .post<ApiResponse<string>>(`${this.baseUrl}/login`, { email, password })
      .pipe(
        tap((response) => {
          if (response.isSuccess) {
            console.log(response.data);
            localStorage.setItem(this.token, response.data);
          }
          return response;
        })
      );
  }
  me(): Observable<ApiResponse<User>> {
    return this.httpClient
      .get<ApiResponse<User>>(`${this.baseUrl}/me`, {
        headers: {
          Authorization: `Bearer ${this.getAccessToken()}`,
        },
      })
      .pipe(
        tap((response) => {
          if (response.isSuccess) {
            localStorage.setItem('user', JSON.stringify(response.data));
          }
        })
      );
  }
  getAccessToken(): string | null {
    return localStorage.getItem(this.token) || ' ';
  }
  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.token);
  }
  LoggedOut(): void {
    localStorage.clear();
  }
  get currentLoggedUser(): User | null {
    const user: User = JSON.parse(localStorage.getItem('user') || ' ');
    return user;
  }
}
