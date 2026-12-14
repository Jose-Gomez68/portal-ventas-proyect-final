import { Component } from '@angular/core';
import { Producto } from '../../core/Models/Producto.model';

@Component({
  selector: 'app-productos',
  standalone: true,
  templateUrl: './Productos.html',
  styleUrl: './Productos.css'
})
export class Productos {

  productos: Producto[] = [
    { id: 1, nombre: 'Leche', precio: 30, stock: 20 },
    { id: 2, nombre: 'Cocacola', precio: 50, stock: 20 },
    { id: 3, nombre: 'Fanta 3Lts', precio: 45, stock: 10 }
  ];

}