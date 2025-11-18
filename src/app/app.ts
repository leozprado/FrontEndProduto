import { HttpClient } from '@angular/common/http';
import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyMaskDirective } from './format';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, CurrencyPipe, DatePipe, FormsModule, CurrencyMaskDirective],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  //instanciando a biblioteca de HTTP cliente
  private http = inject(HttpClient);

  //signal para armazenar a lista de produtos
  produtos = signal<any[]>([]);

  //objeto para armazenar o produto selecionado para edição
  produtoSelecionado: any = {
    id: '',
    nome: '',
    descricao: '',
    preco: 0,
    quantidade: 0,
  };

  //objeto para armazenar os dados do novo produto
  novoProduto: any = {
    nome: '',
    descricao: '',
    preco: 0,
    quantidade: 0,
  };

  //variável para armazenar o ID do produto a ser excluído
  produtoIdParaExcluir: string = '';

  //variável para armazenar o nome do produto a ser excluído
  produtoNomeParaExcluir: string = '';

  //método executado ao carregar o componente
  ngOnInit() {
    this.consultarProdutos();
  }

  //função para realizar a pesquisa de produtos.
  consultarProdutos() {
    console.log('Função de consulta de produtos executada.');

    //realizando a requisição HTTP get para obter a lista de produtos
    this.http.get<any[]>('http://localhost:5099/api/Produtos').subscribe((data) => {
      console.log('Produtos consultados:', data);
      this.produtos.set(data);
    });
  }

  //função para consultar produtos ativos
  consultarProdutosAtivo() {
    console.log('Função de consulta de produtos ativos executada.');

    //realizando a requisição HTTP get para obter a lista de produtos ativos
    this.http.get<any[]>('http://localhost:5099/api/Produtos/ativos').subscribe({
      next: (data) => {
        console.log('Produtos ativos consultados:', data);
        this.produtos.set(data);
      },
      error: (error) => {
        console.error('Erro ao consultar produtos ativos:', error);
        alert('Erro ao consultar produtos ativos. Tente novamente.');
      },
    });
  }

  //função para consultar produtos excluídos
  produtosExcluidos() {
    console.log('Função de consulta de produtos excluídos executada.');

    //realizando a requisição HTTP get para obter a lista de produtos excluídos
    this.http.get<any[]>('http://localhost:5099/api/Produtos/excluidos').subscribe({
      next: (data) => {
        console.log('Produtos excluídos consultados:', data);
        this.produtos.set(data);
      },
      error: (error) => {
        console.error('Erro ao consultar produtos excluídos:', error);
        alert('Erro ao consultar produtos excluídos. Tente novamente.');
      },
    });
  }

  //função para converter valor formatado para número
  converterPrecoParaNumero(valorFormatado: string): number {
    if (!valorFormatado) return 0;
    // Remove pontos e substitui vírgula por ponto
    const valorLimpo = valorFormatado.replace(/\./g, '').replace(',', '.');
    return parseFloat(valorLimpo) || 0;
  }

  //função para cadastrar novo produto
  cadastrarProduto() {
    // Converte o preço formatado para número antes de enviar
    const produtoParaEnviar = {
      ...this.novoProduto,
      preco:
        typeof this.novoProduto.preco === 'string'
          ? this.converterPrecoParaNumero(this.novoProduto.preco)
          : this.novoProduto.preco,
    };

    this.http.post('http://localhost:5099/api/Produtos', produtoParaEnviar).subscribe({
      next: () => {
        console.log('Produto cadastrado com sucesso');
        alert('Produto cadastrado com sucesso!');
        // Limpa o formulário
        this.novoProduto = {
          nome: '',
          descricao: '',
          preco: 0,
          quantidade: 0,
        };
        // Atualiza a lista
        this.consultarProdutos();
        // Fecha o modal
        const modal = document.getElementById('modalCadastrarProduto');
        const bootstrapModal = (window as any).bootstrap.Modal.getInstance(modal);
        bootstrapModal?.hide();
      },
      error: (error) => {
        console.error('Erro ao cadastrar produto:', error);
        alert('Erro ao cadastrar o produto. Tente novamente.');
      },
    });
  }

  //função para abrir modal de edição
  editarProduto(produto: any) {
    console.log('Editar produto:', produto);
    this.produtoSelecionado = { ...produto };
  }

  //função para salvar edição
  salvarEdicao() {
    // Converte o preço formatado para número antes de enviar
    const produtoParaEnviar = {
      ...this.produtoSelecionado,
      preco:
        typeof this.produtoSelecionado.preco === 'string'
          ? this.converterPrecoParaNumero(this.produtoSelecionado.preco)
          : this.produtoSelecionado.preco,
    };

    this.http
      .put(`http://localhost:5099/api/Produtos/${produtoParaEnviar.id}`, produtoParaEnviar)
      .subscribe({
        next: () => {
          console.log('Produto atualizado com sucesso');
          alert('Produto atualizado com sucesso!');
          // Atualiza a lista
          this.consultarProdutos();
          // Fecha o modal
          const modal = document.getElementById('modalEditarProduto');
          const bootstrapModal = (window as any).bootstrap.Modal.getInstance(modal);
          bootstrapModal?.hide();
        },
        error: (error) => {
          console.error('Erro ao atualizar produto:', error);
          alert('Erro ao atualizar o produto. Tente novamente.');
        },
      });
  }

  //função para selecionar produto para exclusão
  selecionarProdutoParaExcluir(id: string) {
    this.produtoIdParaExcluir = id;
    // Encontra o produto pelo ID para pegar o nome
    const produto = this.produtos().find((p) => p.id === id);
    this.produtoNomeParaExcluir = produto ? produto.nome : '';
  }

  //função para confirmar e executar a exclusão
  confirmarExclusao() {
    if (this.produtoIdParaExcluir) {
      this.http
        .delete(`http://localhost:5099/api/Produtos/${this.produtoIdParaExcluir}`)
        .subscribe({
          next: () => {
            console.log('Produto excluído com sucesso:', this.produtoIdParaExcluir);
            alert('Produto excluído com sucesso!');
            // Atualiza a lista chamando a API novamente
            this.consultarProdutos();
            this.produtoIdParaExcluir = '';
            this.produtoNomeParaExcluir = '';
          },
          error: (error) => {
            console.error('Erro ao excluir produto:', error);
            alert('Erro ao excluir o produto. Tente novamente.');
          },
        });
    }
  }

  //função para ativar produto
  ativarProduto(id: string) {
    this.http.put(`http://localhost:5099/api/Produtos/ativar/${id}`, { id: id }).subscribe({
      next: () => {
        console.log('Produto ativado com sucesso:', id);
        alert('Produto ativado com sucesso!');
        // Atualiza a lista
        this.consultarProdutos();
      },
      error: (error) => {
        console.error('Erro ao ativar produto:', error);
        alert('Erro ao ativar o produto. Tente novamente.');
      },
    });
  }
}
