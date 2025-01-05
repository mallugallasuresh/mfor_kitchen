import { Component } from '@angular/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Capacitor } from '@capacitor/core';
import { Platform } from '@ionic/angular';
import { ToastService } from "src/app/services/toast.service";
import { Router } from '@angular/router';
import {
  PushNotifications,
  Token,
  ActionPerformed,
} from '@capacitor/push-notifications';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(
    private platform: Platform,
    private toastService: ToastService,
    private router: Router
  ) {
    this.initializeApp();
  }

  initializeApp() {
    // Wait until platform is ready
    this.platform.ready().then(async () => {
      // If we're on a mobile platform (iOS / Android), not web
      if (Capacitor.getPlatform() !== 'web') {
        // Set StatusBar style (dark / light)
        await StatusBar.setStyle({ style: Style.Light });
        this.registerPushNotifications();
      }
    });
  }

  registerPushNotifications() {
    // Request permissions
    PushNotifications.requestPermissions().then((result) => {
      if (result.receive === 'granted') {
        PushNotifications.register();
      }
    });

    // Get the FCM token
    PushNotifications.addListener('registration', (token: Token) => {
      console.log('FCM Token:', token.value);
      localStorage.setItem('deviceToken', token.value); // Save token locally
    });

    // Handle notifications when received
    PushNotifications.addListener(
      'pushNotificationReceived',
      (notification:any) => {
        console.log('Notification Received:', notification);
        this.toastService.showToast(notification.body);
      }
    );

    // Handle notifications when tapped
    PushNotifications.addListener(
      'pushNotificationActionPerformed',
      (action: ActionPerformed) => {
        console.log('Notification Tapped:', action.notification);
        const orderId = action.notification.data.orderId;
          if (orderId) {
            this.router.navigate(['/order-details', orderId]); // Navigate with orderId
          } else {
            this.router.navigate(['/orders']);
          }
      }
    );
  }
}
