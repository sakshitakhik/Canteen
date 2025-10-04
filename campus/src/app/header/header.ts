import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  constructor(private router: Router) { }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }


  logout() {
    if (sessionStorage.getItem('userName')) {
      sessionStorage.clear()
    }
    alert("Logged out successfully!");
    this.router.navigate(['/login']);
  }

}
