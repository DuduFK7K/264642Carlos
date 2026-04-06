import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-produto',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './produto.html',
  styleUrl: './produto.css'
})
export class Produto {

  constructor(private router: Router) { }

  produtos = [

    {
      id: 1,
      nome: "Notebook",
      preco: 3500,
      descricao: "Notebook i7 16GB RAM",
      emEstoque: true
    },

    {
      id: 2,
      nome: "Mouse Gamer",
      preco: 150,
      descricao: "RGB 7200dpi",
      emEstoque: false
    },

    {
      id: 3,
      nome: "Teclado Mecânico",
      preco: 280,
      descricao: "Switch azul",
      emEstoque: true
    },

    {
      id: 4,
      nome: "Monitor 24'' Full HD",
      preco: 899,
      descricao: "Monitor LED 24 polegadas, resolução Full HD, HDMI e VGA",
      emEstoque: true
    },

    {
      id: 5,
      nome: "Headset Gamer",
      preco: 199,
      descricao: "Headset com som surround, microfone ajustável e iluminação LED",
      emEstoque: true
    },

    {
      id: 6,
      nome: "Cadeira Gamer",
      preco: 1200,
      descricao: "Cadeira ergonômica reclinável com apoio lombar e ajuste de altura",
      emEstoque: false
    }

  ];

  comprar(id: number) {
    this.router.navigate(['/produto-detalhe', id]);
  }

}
