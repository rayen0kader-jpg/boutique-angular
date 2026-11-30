import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NavigationBar } from '../navigation-bar/navigation-bar';

@Component({
  selector: 'app-home',
  imports: [NavigationBar, RouterLink, RouterOutlet],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {}
