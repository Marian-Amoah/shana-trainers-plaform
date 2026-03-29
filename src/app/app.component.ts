import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'edupulse-dashboard';

  constructor(public router: Router) {}
  
  showSidebar(): boolean {
    return this.router.url !== '/login' && this.router.url !== '/signup';
  }
}
