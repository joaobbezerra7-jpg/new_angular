import { Component } from '@angular/core';
import { ClienteService } from '../../services/cliente';

@Component({
  selector: 'app-lista-clientes',
  imports: [],
  templateUrl: './lista-clientes.html',
  styleUrl: './lista-clientes.css',
})
export class ListaClientes {

  clientes: any[] = [];

  constructor(private clienteService: ClienteService) {

    this.clientes = this.clienteService.listarClientes();

  }

}