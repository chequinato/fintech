import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NotificationsOverlayComponent } from './components/notifications-overlay.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NotificationsOverlayComponent],
  template: `
    <router-outlet />
    <app-notifications-overlay />
  `,
  styles: [],
})
export class App {
  protected readonly title = signal('frontend');
}
