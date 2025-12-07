import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../services/auth-service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
<<<<<<< HEAD
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { ApiResponse } from '../models/api-response';
import { Router, RouterLink } from '@angular/router';
import { Button } from '../components/button/button';
=======
import {MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { ApiResponse } from '../models/api-response';
import { Router, RouterLink } from '@angular/router';
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
@Component({
  selector: 'app-register',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
<<<<<<< HEAD
    RouterLink,
    Button,
  ],
=======
    RouterLink
],
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  email!: string;
  password!: string;
  fullName!: string;
  userName!: string;
  ProfilePicture: string = 'https://randomuser.me/api/portraits/lego/5.jpg';
  ProfileImage: File | null = null;
  authService = inject(AuthService);
<<<<<<< HEAD
  snackBar = inject(MatSnackBar);
  router = inject(Router);
=======
  snackBar=inject(MatSnackBar);
  router=inject(Router);
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
  hide = signal(false);
  togglePassword(event: MouseEvent) {
    this.hide.set(!this.hide);
  }
  register() {
<<<<<<< HEAD
    this.authService.isLoading.set(true);
=======
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
    let formData = new FormData();
    formData.append('email', this.email);
    formData.append('password', this.password);
    formData.append('fullname', this.fullName);
    formData.append('username', this.userName);
    formData.append('ProfileImage', this.ProfileImage!);

    this.authService.register(formData).subscribe({
      next: () => {
<<<<<<< HEAD
        this.snackBar.open('User Register SuccessFully', 'close', {
          duration: 500,
        });
        this.authService.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        let err = error.error as ApiResponse<string>;
        this.snackBar.open(err.error, 'Close');
        this.authService.isLoading.set(false);
      },
      complete: () => {
        this.router.navigate(['/']);
        this.authService.isLoading.set(false);
=======
        this.snackBar.open("User Register SuccessFully","close");
      },
      error:(error:HttpErrorResponse)=>{
        let err=error.error as ApiResponse<string>;
        this.snackBar.open(err.error,"Close");
      },
      complete:()=>{
        this.router.navigate(['/']);
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
      },
    });
  }
  OnFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.ProfileImage = file;
      const reader = new FileReader();
      reader.onload = (e) => {
        this.ProfilePicture = e.target!.result as string;
<<<<<<< HEAD
      };
      reader.readAsDataURL(file);
=======
        console.log(e.target?.result);
      };
      reader.readAsDataURL(file);
      console.log(this.ProfilePicture);
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
    }
  }
}
