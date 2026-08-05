import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  clientes: any[] = [];

  constructor() { }

  adicionarCliente(cliente: any) {
    this.clientes.push(cliente);
  }

  listarClientes() {
    return this.clientes;
  }

}