import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  clientes: any[] = [];

  indiceEdicao: number | null = null;

  constructor() { }

  adicionarCliente(cliente: any) {
    this.clientes.push(cliente);
  }

  listarClientes() {
    return this.clientes;
  }

  removerCliente(indice: number) {

    this.clientes.splice(indice, 1);
  
  }

  editarCliente(indice: number, cliente: any) {

    this.clientes[indice] = cliente;
  
  }

  buscarCliente(indice: number) {

    return this.clientes[indice];
  
  }

  definirIndiceEdicao(indice: number) {

    this.indiceEdicao = indice;
  
  }

  obterIndiceEdicao() {

    return this.indiceEdicao;
  
  }





}