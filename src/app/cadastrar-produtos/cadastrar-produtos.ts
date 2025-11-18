import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CurrencyMaskDirective } from '../format';

@Component({
  selector: 'app-cadastrar-produtos',
  imports: [FormsModule, RouterLink, CurrencyMaskDirective],
  templateUrl: './cadastrar-produtos.html',
  styleUrl: './cadastrar-produtos.css',
})
export class CadastrarProdutos {
  private http = inject(HttpClient);
  private router = inject(Router);

  //objeto para armazenar os dados do novo produto
  novoProduto: any = {
    nome: '',
    descricao: '',
    preco: 0,
    quantidade: 0,
  };

  //função para converter valor formatado para número
  converterPrecoParaNumero(valorFormatado: string): number {
    if (!valorFormatado) return 0;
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
        // Redireciona para a página principal
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Erro ao cadastrar produto:', error);
        alert('Erro ao cadastrar o produto. Tente novamente.');
      },
    });
  }
}
