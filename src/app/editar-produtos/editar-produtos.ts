import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-editar-produtos',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './editar-produtos.html',
  styleUrl: './editar-produtos.css',
})
export class EditarProdutos {
  //instanciando a biblioteca HTTPClient
  private http = inject(HttpClient);

  //instanciando a biblioteca activatedRoute para capturar o ID da rota
  private activatedRoute = inject(ActivatedRoute);

  //atributo para armazenar o ID do produto
  id: string = '';

  mensagem = signal<string>('');

  //estrutura do formulário
  formulario = new FormGroup({
    nome: new FormControl('', [Validators.required]),
    descricao: new FormControl('', [Validators.required]),
    preco: new FormControl('', [Validators.required]),
    quantidade: new FormControl('', [Validators.required]),
  });

  //evento executado sempre que a pagina é aberta.
  ngOnInit() {
    this.id = this.activatedRoute.snapshot.paramMap.get('id') as string;
    //consultar os dados do produto pelo ID
    this.http.get(`http://localhost:5099/api/Produtos/${this.id}`).subscribe((data: any) => {
      //preenchendo o formulário com os dados do produto
      this.formulario.patchValue(data);
      // this.formulario.setValue({
      //   nome: data.nome,
      //   descricao: data.descricao,
      //   preco: data.preco,
      //   quantidade: data.quantidade,
      // });
    });
  }

  //função para atualizar o produto
  AtualizarProduto() {
    this.http
      .put(`http://localhost:5099/api/produtos/${this.id}`, this.formulario.value)
      .subscribe((data: any) => {
        this.mensagem.set(data.mensagem); //capturando a mensagem de sucesso da API
        this.formulario.patchValue(data); //preenchendo o formulário com os dados atualizados
        this.formulario.reset(); //resetando o formulário
      });
  }
}
