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

  constructor(private fb: FormBuilder, private clienteService: ClienteService) {

    this.formulario = this.fb.group({

      nome: ['', Validators.required],

      email: ['', [Validators.required, Validators.email]],

      cpf: ['', Validators.required],

      dataNascimento: ['', Validators.required],

      uf: ['', Validators.required],

      municipio: ['', Validators.required]

    });

  }

  salvar() {

    this.clienteService.adicionarCliente(this.formulario.value);

    console.log("salvo");
    

  }

}