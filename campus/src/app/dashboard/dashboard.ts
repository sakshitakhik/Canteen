import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Header } from '../header/header';

@Component({
  selector: 'app-dashboard',
  imports: [RouterModule, Header],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
 constructor(private router: Router) {}

  onClick(){
    this.router.navigate(['/menu']);
  }

}
