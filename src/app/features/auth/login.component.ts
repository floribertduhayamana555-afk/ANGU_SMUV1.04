import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { LoginRequest } from './auth.interface';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <h1>Login</h1>

        @if (error()) {
          <div class="error" role="alert">
            {{ error() }}
          </div>
        }

        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="login-form">
          <div class="form-group">
            <label for="username">Username</label>
            <input
              id="username"
              type="text"
              formControlName="username"
              required
              aria-required="true"
              placeholder="Enter your username"
            />
            @if (loginForm.controls.username.invalid && loginForm.controls.username.touched) {
              <small class="error">Username is required</small>
            }
          </div>
          <div class="form-group">
            <label for="password">Password</label>
            <div class="password-input-wrapper">
              <input
                id="password"
                [type]="showPassword() ? 'text' : 'password'"
                formControlName="password"
                required
                aria-required="true"
                placeholder="Enter your password"
              />
              <button
                type="button"
                (click)="togglePasswordVisibility()"
                class="toggle-password"
                aria-label="Toggle password visibility"
              >
                @if (showPassword()) {
                  <svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                } @else {
                  <svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                }
              </button>
            </div>
            @if (loginForm.controls.password.invalid && loginForm.controls.password.touched) {
              <small class="error">Password is required</small>
            }
          </div>
          <button type="submit" [disabled]="loginForm.invalid || loggingIn()">
            @if (loggingIn()) {
              Logging in...
            } @else {
              Login
            }
          </button>
        </form>
      </div>
    </div>
  `,
  styles: `
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
      padding: 1rem;
      position: relative;
      overflow: hidden;
    }

    .login-container::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%);
      animation: rotate 20s linear infinite;
    }

    @keyframes rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .login-card {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      padding: 3rem;
      border-radius: 20px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
      width: 100%;
      max-width: 420px;
      position: relative;
      z-index: 1;
    }

    h1 {
      margin: 0 0 0.5rem 0;
      color: #1a1a2e;
      font-size: 1.5rem;
      font-weight: 700;
      text-align: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .login-card::after {
      content: '';
      display: block;
      text-align: center;
      font-size: 0.875rem;
      color: #666;
      margin-bottom: 2rem;
      font-weight: 500;
      letter-spacing: 1px;
    }

    .login-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-group label {
      font-weight: 600;
      color: #374151;
      font-size: 0.875rem;
      letter-spacing: 0.5px;
    }

    .form-group input {
      padding: 1rem;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      font-size: 1rem;
      font-family: inherit;
      transition: all 0.3s ease;
      background: #f9fafb;
    }

    .form-group input:focus {
      outline: none;
      border-color: #667eea;
      background: white;
      box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
    }

    .form-group input::placeholder {
      color: #9ca3af;
    }

    .password-input-wrapper {
      position: relative;
    }

    .password-input-wrapper input {
      padding-right: 4rem;
    }

    .toggle-password {
      position: absolute;
      right: 0.75rem;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: #667eea;
      cursor: pointer;
      padding: 0.25rem;
      transition: color 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .eye-icon {
      width: 1.25rem;
      height: 1.25rem;
    }

    .toggle-password:hover {
      color: #764ba2;
    }

    .form-group .error {
      color: #dc2626;
      font-size: 0.75rem;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .login-form button {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1rem;
      border: none;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-top: 0.5rem;
      box-shadow: 0 4px 6px -1px rgba(102, 126, 234, 0.4);
    }

    .login-form button:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 15px -3px rgba(102, 126, 234, 0.5);
    }

    .login-form button:active:not(:disabled) {
      transform: translateY(0);
    }

    .login-form button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      transform: none;
    }

    .error {
      background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
      color: #dc2626;
      padding: 1rem;
      border-radius: 12px;
      border: 1px solid #fca5a5;
      font-size: 0.875rem;
      margin-bottom: 1.5rem;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .error::before {
      content: '⚠';
      font-size: 1.25rem;
    }
  `,
})
export class LoginComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  loggingIn = signal(false);
  error = signal<string | null>(null);
  showPassword = signal(false);

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  togglePasswordVisibility() {
    this.showPassword.update(v => !v);
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.loggingIn.set(true);
    this.error.set(null);
    const request: LoginRequest = this.loginForm.getRawValue();

    console.log('Logging in with request:', request);

    this.authService.login(request).subscribe({
      next: (response) => {
        console.log('Login response:', response);
        if (response.success) {
          localStorage.setItem('accessToken', response.auth.accessToken);
          localStorage.setItem('userAuth', JSON.stringify(response.userAuth));
          this.router.navigate(['/dashboard']);
        } else {
          this.error.set('Login failed');
          this.loggingIn.set(false);
        }
      },
      error: (err) => {
        console.error('Error logging in:', err);
        this.loggingIn.set(false);

        if (err.status === 401) {
          this.error.set('Nom d\'utilisateur ou mot de passe incorrect');
        } else if (err.status === 0) {
          this.error.set('Impossible de se connecter au serveur. Vérifiez votre connexion.');
        } else if (err.status >= 500) {
          this.error.set('Erreur serveur. Veuillez réessayer plus tard.');
        } else {
          this.error.set('Une erreur est survenue lors de la connexion.');
        }
      },
    });
  }
}
