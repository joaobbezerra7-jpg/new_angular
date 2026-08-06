import { Component } from '@angular/core';
import { ClienteService } from '../../services/cliente';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lista-clientes',
  imports: [],
  templateUrl: './lista-clientes.html',
  styleUrl: './lista-clientes.css',
})
export class ListaClientes {

  clientes: any[] = [];

  constructor(
    private clienteService: ClienteService,
    private router: Router
  ) {
  
    this.clientes = this.clienteService.listarClientes();
  
  }


  remover(indice: number) {

    this.clienteService.removerCliente(indice);
  
  }

  editar(indice: number) {

    this.clienteService.definirIndiceEdicao(indice);

  this.router.navigate(['/cadastro']);

  
  }

}