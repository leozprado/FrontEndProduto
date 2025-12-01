import { Routes } from '@angular/router';
import { CadastrarProdutos } from './cadastrar-produtos/cadastrar-produtos';
import { consultarProdutos } from './consultar-produtos/consultar-produtos';
import { EditarProdutos } from './editar-produtos/editar-produtos';

//mapeamento de rotas da aplicação
export const routes: Routes = [
  {
    path: 'cadastrar-produtos', //rota para o componente de cadastro de produtos
    component: CadastrarProdutos, //componente a ser carregado
  },
  {
    path: 'consultar-produtos', //rota para o componente de consulta de produtos
    component: consultarProdutos, //componente a ser carregado
  },
  {
    path: 'editar-produtos/:id', //rota para o componente de edição de produtos
    component: EditarProdutos, //componente a ser carregado
  },
  {
    path: '', //rota padrão da aplicação
    redirectTo: 'cadastrar-produtos', //redireciona para a rota de cadastro de produtos
    pathMatch: 'full', //corresponde exatamente à rota vazia
  },
];
