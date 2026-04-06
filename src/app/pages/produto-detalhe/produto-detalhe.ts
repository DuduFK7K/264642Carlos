import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-produto-detalhe',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css'
})
export class ProdutoDetalhe {

  produto: any;

  produtos = [

    {
      id: 1,
      nome: "Notebook",
      preco: 3500,
      descricao: "Notebook com processador Intel i7 de alta performance, 16GB de memória RAM e SSD rápido. Ideal para estudos, programação, trabalho e jogos leves.",
      emEstoque: true
    },

    {
      id: 2,
      nome: "Mouse Gamer",
      preco: 150,
      descricao: "Mouse gamer com iluminação RGB personalizável, sensor de 7200dpi de alta precisão e design ergonômico para longas sessões de uso.",
      emEstoque: false
    },

    {
      id: 3,
      nome: "Teclado Mecânico",
      preco: 280,
      descricao: "Teclado mecânico com switches azuis, resposta rápida e alta durabilidade. Excelente para digitação confortável e jogos competitivos.",
      emEstoque: true
    },

    {
      id: 4,
      nome: "Monitor 24'' Full HD",
      preco: 899,
      descricao: "Monitor LED de 24 polegadas com resolução Full HD (1920x1080), cores vibrantes e conexões HDMI e VGA. Ótimo para trabalho e entretenimento.",
      emEstoque: true
    },

    {
      id: 5,
      nome: "Headset Gamer",
      preco: 199,
      descricao: "Headset gamer com som surround imersivo, microfone com redução de ruído e iluminação LED. Perfeito para jogos online e chamadas.",
      emEstoque: true
    },

    {
      id: 6,
      nome: "Cadeira Gamer",
      preco: 1200,
      descricao: "Cadeira gamer ergonômica com ajuste de altura, encosto reclinável e apoio lombar. Proporciona conforto durante longas horas de uso.",
      emEstoque: false
    }
  ];

  constructor(private route: ActivatedRoute) {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.produto = this.produtos.find(p => p.id === id);

  }

}
