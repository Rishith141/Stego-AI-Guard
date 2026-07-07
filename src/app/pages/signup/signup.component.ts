import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
})
export class SignupComponent {
  userData = {
    username: '',
    email: '',
    password: '',
  };
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  signup() {
    this.authService.signup(this.userData).subscribe({
      next: () => this.router.navigate(['/login']),
      error: (err) => (this.error = err.error.error || 'Signup failed'),
    });
  }
}
