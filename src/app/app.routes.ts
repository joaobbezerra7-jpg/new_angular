import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Cadastro } from './pages/cadastro/cadastro';
import { ListaClientes } from './pages/lista-clientes/lista-clientes';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'cadastro',
    component: Cadastro
  },

  {
    path: 'lista-clientes',
    component: ListaClientes
  }

];