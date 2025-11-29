import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})
export class LoginComponent {
    username = '';
    password = '';

    email = '';
    confirmPassword = '';
    passwordError = '';

    loading = false;
    isRegistering = false;

    constructor(private auth: AuthService, private router: Router) { }

    toggleMode() {
        this.isRegistering = !this.isRegistering;
        this.passwordError = '';
    }

    validatePassword(): boolean {
        const strongRegex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})");

        if (!strongRegex.test(this.password)) {
            this.passwordError = "Password must be 8+ chars, include 1 Uppercase, 1 Number & 1 Special Char";
            return false;
        }

        if (this.password !== this.confirmPassword) {
            this.passwordError = "Passwords do not match!";
            return false;
        }

        this.passwordError = '';
        return true;
    }

    onSubmit() {
        this.loading = true;
        this.passwordError = '';

        if (this.isRegistering) {

            if (!this.validatePassword()) {
                this.loading = false;
                return;
            }

            this.auth.register(this.username, this.email, this.password).subscribe({
                next: () => {
                    this.loading = false;
                    alert('Registration successful! Please login.');
                    this.isRegistering = false;
                },
                error: (err) => {
                    this.loading = false;
                    alert(err?.error?.message || 'Registration failed');
                }
            });
        } else {

            this.auth.login(this.username, this.password).subscribe({
                next: () => {
                    this.loading = false;
                    this.router.navigate(['/dashboard']);
                },
                error: (err) => {
                    this.loading = false;
                    alert(err?.error?.message || 'Login failed');
                }
            });
        }
    }
}