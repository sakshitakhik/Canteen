import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Header } from "../header/header";
import { CartService } from '../service/cart-service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-cart',
  imports: [CommonModule, FormsModule, Header],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  constructor(private cartService: CartService, private router: Router) { }

  get cartItems() {
    return this.cartService.getItems();
  }

  getTotal(): number {
    return this.cartService.getTotal();
  }

  removeItem(index: number) {
    this.cartService.removeItem(index);
  }
  placeOrder() {
    if (this.cartService.checkUser()) {

      const order = this.cartService.placeOrder();
      alert(`1Order #${order.id}placed successfully!`);
      this.router.navigate(['order'])

    } else {
      this.router.navigate(['login'])
    }
  }
}


