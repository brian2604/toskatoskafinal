import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { JuegosService, Juego } from '../services/juegos';
import { Nav } from '../shared/components/nav/nav';
import { Footer } from '../shared/components/footer/footer';

@Component({
  selector: 'app-detalles',
  standalone: true,
  imports: [Nav, Footer, CurrencyPipe, RouterModule],
  templateUrl: './detalles.html',
  styleUrls: ['./detalles.css']
})
export class Detalles implements OnInit {
  juego?: Juego;

  constructor(
    private route: ActivatedRoute,
    private juegosService: JuegosService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.juegosService.getJuegoById(id).subscribe(j => {
      this.juego = j;
    });
  }
}

