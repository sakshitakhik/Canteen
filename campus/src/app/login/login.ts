import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../service/cart-service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
  standalone: true
})
export class Login {
  email: string = '';
  password: string = '';
  users: any[] = [];

  constructor(private router: Router, private http: HttpClient, private cart: CartService) {
    this.http.get<any[]>('assets/users.json').subscribe(data => {
      this.users = data;
    });
  }

  login() {
    if (this.email && this.password) {
      const user = this.users.find(
        u => u.email === this.email && u.password === this.password
      );

      if (user) {
        sessionStorage.setItem('userEmail', user.email);
        sessionStorage.setItem('userName', user.name);
        if (this.cart.getCartLength() > 0) {
          this.router.navigate(['cart']);
        } else {
          this.router.navigate(['menu']);
        }

      } else {
        alert("Invalid email or password!");
      }
    } else {
      alert("Please enter email and password");
    }
  }
}
