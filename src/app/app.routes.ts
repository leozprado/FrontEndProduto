import { Routes } from '@angular/router';
import { CadastrarProdutos } from './cadastrar-produtos/cadastrar-produtos';
import { ConsultarProdutos } from './consultar-produtos/consultar-produtos';
import { EditarProdutos } from './editar-produtos/editar-produtos';

export const routes: Routes = [
  {
    path: 'cadastrar-produtos',
    component: CadastrarProdutos,
  },
  {
    path: 'consultar-produtos',
    component: ConsultarProdutos,
  },
  {
    path: 'editar-produtos/:id',
    component: EditarProdutos,
  }
];
