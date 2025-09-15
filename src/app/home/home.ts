import { Component, OnInit, OnDestroy, ChangeDetectorRef, signal } from '@angular/core';
import { Nav } from '../shared/components/nav/nav';
import { Footer } from '../shared/components/footer/footer';
import { RouterLink, RouterModule } from '@angular/router';
import { Buscador } from '../shared/components/buscador/buscador';
import { JuegosService, Juego } from '../services/juegos';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-home',
  imports: [Nav, Footer, Buscador, RouterModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit, OnDestroy {
  
  carouselItems = [
    {
      image: 'assets/images/redDead.jpg',
      title: 'Red Dead Redemption 2',
      description: 'Vive la aventura en el Salvaje Oeste.',
      price: '$120.000',
      link: '/comprar/red-dead'
    },
    {
      image: 'assets/images/fornite2.jpg',
      title: 'Fortnite',
      description: 'El battle royale más popular.',
      price: 'Gratis',
      link: '/comprar/fortnite'
    },
    {
      image: 'assets/images/detroit2.jpg',
      title: 'Detroit Become Human',
      description: 'Una historia futurista llena de decisiones.',
      price: '$140.000',
      link: '/comprar/detroit'
    },
    {
      image: 'assets/images/theForest.jpg',
      title: 'The Forest',
      description: 'Sobrevive en una isla llena de misterios.',
      price: '$90.000',
      link: '/comprar/the-forest'
    }
  ];

  currentIndex = 0;
  intervalId: any = null;
  juegos: Juego[] = [];

  constructor(private cdr: ChangeDetectorRef, private juegosService: JuegosService) {}

  ngOnInit(): void {
    this.startCarousel();

    this.juegosService.getJuegos().subscribe(data => {
      this.juegos = data;
    });
  }

  ngOnDestroy(): void {
    this.stopCarousel();
  }

  startCarousel(): void {
    // evita crear múltiples intervalos
    this.stopCarousel();
    this.intervalId = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.carouselItems.length;
      this.cdr.detectChanges();
    }, 5000);
  }

  stopCarousel(): void {
    if (this.intervalId != null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private resetCarouselInterval(): void {
    // reinicia el autoplay después de una acción manual
    this.stopCarousel();
    this.startCarousel();
  }

  prevSlide(): void {
    this.currentIndex =
      (this.currentIndex - 1 + this.carouselItems.length) % this.carouselItems.length;
    this.cdr.detectChanges();
    this.resetCarouselInterval();
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.carouselItems.length;
    this.cdr.detectChanges();
    this.resetCarouselInterval();
  }

  protected readonly promiciones = signal('Promociones');
  protected readonly masJugados = signal('Mas jugados');
}
