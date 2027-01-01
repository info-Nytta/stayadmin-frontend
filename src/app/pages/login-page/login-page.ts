import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login-page',
  styleUrl: './login-page.scss',
  templateUrl: './login-page.html',
})
export class LoginPage {

  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  public loginError = '';
  public isLoggingIn = false;

  public readonly loginForm = this.formBuilder.group({
    username: this.formBuilder.nonNullable.control('', [
      Validators.required,
      Validators.pattern(/\S/),
    ]),
    password: this.formBuilder.nonNullable.control('', [
      Validators.required,
    ]),
  });

  public login(): void {
    if (this.isLoggingIn) { return; }
    this.loginError = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { username, password } = this.loginForm.getRawValue();
    this.isLoggingIn = true;

    this.authService.login(username, password).subscribe({
      next: (result) => {
        this.isLoggingIn = false;
        this.cdr.markForCheck();
        localStorage.setItem('token', result.token);
        localStorage.setItem('username', username);
        this.router.navigateByUrl('/summary');
      },
      error: (error) => {
        this.isLoggingIn = false;
        this.loginError = error.status === 401
          ? 'Helytelen felhasználónév vagy jelszó.'
          : 'A bejelentkezés nem sikerült. Próbáld újra később.';

        this.cdr.markForCheck();
      },
    });
}


}
