import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClienteService } from '../../services/cliente';

@Component({
  selector: 'app-cadastro',
  imports: [ReactiveFormsModule],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro {

  formulario: FormGroup;

  indiceEdicao: number | null = null;

  constructor(
    private fb: FormBuilder,
    private clienteService: ClienteService
  ) {

    this.formulario = this.fb.group({

      nome: ['', Validators.required],

      email: ['', [Validators.required, Validators.email]],

      cpf: ['', Validators.required],

      dataNascimento: ['', Validators.required],

      uf: ['', Validators.required],

      municipio: ['', Validators.required]

    });

    // VERIFICA SE ESTÁ EDITANDO UM CLIENTE
    const indice = this.clienteService.obterIndiceEdicao();

    if (indice !== null) {

      const cliente = this.clienteService.buscarCliente(indice);

      this.indiceEdicao = indice;

      this.formulario.patchValue(cliente);

    }

  }

  salvar() {

    if (this.indiceEdicao === null) {

      this.clienteService.adicionarCliente(this.formulario.value);

      console.log("Cliente cadastrado!");
      this.formulario.reset();

    } else {

      this.clienteService.editarCliente(
        this.indiceEdicao,
        this.formulario.value
      );

      console.log("Cliente editado!");

      this.indiceEdicao = null;

    }

  }

}