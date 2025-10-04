import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Header } from "../header/header";
import { CartService } from '../service/cart-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-menu',
  imports: [CommonModule, Header, FormsModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {
  constructor(private cartService: CartService) { }
  searchText: string = '';

  foodItems = [
    { id: 1, name: 'Veg Burger', price: 80, img: 'assets/burger.jpeg' },
    { id: 2, name: 'Cheese Pizza', price: 150, img: 'assets/pizza.jpeg' },
    { id: 3, name: 'Samosa', price: 20, img: 'assets/samosa.jpeg' },
    { id: 4, name: 'Vada Pav', price: 25, img: 'assets/vadapav.jpeg' },
    { id: 5, name: 'dosa', price: 30, img: 'assets/dosa.jpeg' },
  ];


  get filteredItems() {
    if (!this.searchText) {
      return this.foodItems;
    }
    return this.foodItems.filter(item =>
      item.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
  addToCart(item: any) {
    this.cartService.addItem(item);
    alert(`${item.name} added to cart!`);
  }
}