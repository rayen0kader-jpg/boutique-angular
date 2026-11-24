
import { Component } from '@angular/core';
import { NavigationBar } from '../navigation-bar/navigation-bar';
import { Menu } from '../menu/menu';
import { Products } from '../products/products';

@Component({
  selector: 'app-home',
  imports: [NavigationBar, Menu, Products],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
}
