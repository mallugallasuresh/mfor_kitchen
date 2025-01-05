import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {
  loginForm!: FormGroup; // Reactive Form

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    // Initialize the form with validators
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]], // Email validation
      password: ['', [Validators.required, Validators.minLength(6)]], // Password validation
    });
  }

  // Easy getters for form controls
  get email() {
    return this.loginForm.get('email')!;
  }

  get password() {
    return this.loginForm.get('password')!;
  }

  // Login method
  async login() {
    if (this.loginForm.invalid) {
      return; // Exit if the form is invalid
    }
    const deviceToken = localStorage.getItem('deviceToken');
    const credentials = this.loginForm.value;
    this.authService.login(credentials).subscribe(
      async (response) => {
        this.authService.setAuthenticationStatus(true);
        console.log("Device token "+deviceToken);
        localStorage.setItem('token', response.token);
        localStorage.setItem('userId', response.userId);
        this.authService.updateDeviceToken(deviceToken).subscribe(
          () => console.log('Device token updated'),
          (err) => console.error('Failed to update device token', err)
        );

        this.router.navigate(['/orders']);
      },
      async (error) => {
        const toast = await this.toastController.create({
          message: 'Login failed. Please check your credentials!',
          duration: 2000,
          color: 'danger',
        });
        await toast.present();
      }
    );
  }
}
