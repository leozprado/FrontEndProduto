import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-consultar-produtos',
  imports: [
    CommonModule, //bliblioteca de funçõescomum do Angular
    RouterLink, //para navegação entre rotas
  ],
  templateUrl: './consultar-produtos.html',
  styleUrl: './consultar-produtos.css',
})
export class consultarProdutos {
  //atributo signal
  mensagem = signal<string>('');
  produtos = signal<Array<any>>([]);

  //instanciando a biblioteca de HTTP cliente
  private http = inject(HttpClient);

  //função para realizar a pesquisa de produtos.
  ngOnInit() {
    //definindo uma mensagem inicial
    this.mensagem.set('Consultando produtos...');

    //realizando a requisição HTTP get para obter a lista de produtos
    this.http.get('http://localhost:5099/api/Produtos').subscribe((data) => {
      //atualizando o signal produtos com os dados recebidos
      this.produtos.set(data as Array<any>);
      this.mensagem.set('');
    });
  }

  //função para excluir um produto pelo ID
  excluirProduto(id: string) {
    if (confirm('Deseja realmente excluir este produto?')) {
      //enviando uma requisição HTTP DELETE para a API
      this.http.delete(`http://localhost:5099/api/Produtos/${id}`).subscribe((data: any) => {
        alert(data.mensagem); //exibindo a mensagem de sucesso
        //atualizando a lista de produtos após a exclusão
        this.ngOnInit();
      });
    }
  }
}
