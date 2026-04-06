import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Produto } from './pages/produto/produto';
import { ProdutoDetalhe } from './pages/produto-detalhe/produto-detalhe';
import { Sobre } from './pages/sobre/sobre';

export const routes: Routes = [

  { path: 'home', component: Home },

  { path: 'produtos', component: Produto },

  { path: 'sobre', component: Sobre },

  { path: 'produto-detalhe/:id', component: ProdutoDetalhe },

  { path: '', redirectTo: '/home', pathMatch: 'full' },

  { path: '**', redirectTo: '/home' }

];
