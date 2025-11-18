import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CurrencyMaskDirective } from '../format';

@Component({
  selector: 'app-editar-produtos',
  imports: [FormsModule, RouterLink, CurrencyMaskDirective],
  templateUrl: './editar-produtos.html',
  styleUrl: './editar-produtos.css',
})
export class EditarProdutos implements OnInit {
  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  produto = signal<any>(null);

  ngOnInit() {
    // Pega o ID da rota
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.obterProduto(id);
    }
  }

  //função para obter produto por ID
  obterProduto(id: string) {
    this.http.get<any>(`http://localhost:5099/api/Produtos/${id}`).subscribe({
      next: (data) => {
        console.log('Produto obtido:', data);
        this.produto.set(data);
      },
      error: (error) => {
        console.error('Erro ao obter produto:', error);
        alert('Erro ao carregar o produto. Tente novamente.');
        this.router.navigate(['/']);
      },
    });
  }

  //função para converter valor formatado para número
  converterPrecoParaNumero(valorFormatado: string): number {
    if (!valorFormatado) return 0;
    const valorLimpo = valorFormatado.replace(/\./g, '').replace(',', '.');
    return parseFloat(valorLimpo) || 0;
  }

  //função para salvar edição
  salvarEdicao() {
    const produtoParaEnviar = {
      ...this.produto(),
      preco:
        typeof this.produto().preco === 'string'
          ? this.converterPrecoParaNumero(this.produto().preco)
          : this.produto().preco,
    };

    this.http
      .put(`http://localhost:5099/api/Produtos/${produtoParaEnviar.id}`, produtoParaEnviar)
      .subscribe({
        next: () => {
          console.log('Produto atualizado com sucesso');
          alert('Produto atualizado com sucesso!');
          this.router.navigate(['/consultar-produtos']);
        },
        error: (error) => {
          console.error('Erro ao atualizar produto:', error);
          alert('Erro ao atualizar o produto. Tente novamente.');
        },
      });
  }
}
