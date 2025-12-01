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

@Component({
  selector: 'app-cadastrar-produtos',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './cadastrar-produtos.html',
  styleUrl: './cadastrar-produtos.css',
})
export class CadastrarProdutos {
  //instanciando a biblioteca HTTPClient
  private http = inject(HttpClient);

  mensagem = signal<string>('');

  //estrutura do formulário
  formulario = new FormGroup({
    nome: new FormControl('', [Validators.required]),
    descricao: new FormControl('', [Validators.required]),
    preco: new FormControl('', [Validators.required]),
    quantidade: new FormControl('', [Validators.required]),
  });

  cadastrarProduto() {
    //fazendo uma requisição do tipo POST para a API
    this.http
      .post('http://localhost:5099/api/produtos', this.formulario.value)
      .subscribe((data: any) => {
        this.mensagem.set(data.mensagem); //capturando a mensagem de sucesso da API
        this.formulario.reset(); //resetando o formulário
        
      });
  }
}
