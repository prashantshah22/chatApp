import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '../services/auth-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { ApiResponse } from '../models/api-response';
import { Router, RouterLink } from '@angular/router';
<<<<<<< HEAD
import { Button } from '../components/button/button';
=======
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
@Component({
  selector: 'app-login',
  imports: [
    MatInputModule,
    MatIconModule,
    MatFormFieldModule,
    FormsModule,
    MatButtonModule,
    RouterLink,
<<<<<<< HEAD
    Button,
=======
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email!: string;
  password!: string;
<<<<<<< HEAD
  authService = inject(AuthService);
=======
  private authService = inject(AuthService);
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
  snackBar = inject(MatSnackBar);
  router = inject(Router);
  hide = signal(false);
  togglePassword(event: MouseEvent) {
    this.hide.set(!this.hide);
    event.stopPropagation();
  }
  login() {
<<<<<<< HEAD
    this.authService.isLoading.set(true);
    this.authService.login(this.email.trim(), this.password.trim()).subscribe({
      next: () => {
        this.authService.me().subscribe();
        this.snackBar.open('LogIn successful', 'Close', {
          duration: 500,
        });
        this.authService.isLoading.set(false);
=======
    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        this.authService.me().subscribe();
        this.snackBar.open('LogIn successful', 'Close');
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
      },
      error: (error: HttpErrorResponse) => {
        let err = error.error as ApiResponse<string>;
        this.snackBar.open(err.error, 'Close');
<<<<<<< HEAD
        this.authService.isLoading.set(false);
      },
      complete: () => {
        this.router.navigate(['/']);
        this.authService.isLoading.set(false);
=======
      },
      complete: () => {
        this.router.navigate(['/']);
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
      },
    });
  }
}
