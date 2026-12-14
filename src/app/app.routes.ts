import { Routes } from '@angular/router';

import { Categorias } from './features/Categorias/Categorias';          
import { Productos } from './features/Productos/Productos';
export const routes: Routes = [

    {
    path: 'categorias',
    component: Categorias
    },
    
    {
    path: 'productos',
    component: Productos
    },

];