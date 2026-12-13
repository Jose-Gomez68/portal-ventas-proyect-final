import { Component } from '@angular/core';

@Component({
  selector: 'app-categorias',
  standalone: true,
  templateUrl: './Categorias.html',
  styleUrl: './Categorias.css'
})

export class Categorias {

  isMenuActive: boolean = false;

  toggleMenu(): void {
    this.isMenuActive = !this.isMenuActive;
  }

}