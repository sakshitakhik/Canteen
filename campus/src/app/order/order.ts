import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Header } from '../header/header';
import { CartService } from '../service/cart-service';

@Component({
  selector: 'app-order',
  imports: [CommonModule, FormsModule, Header],
  templateUrl: './order.html',
  styleUrl: './order.css'
})
export class Order {
  constructor(private cartService: CartService) { }

  get orders() {
    return this.cartService.getOrders();
  }
}
