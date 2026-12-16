import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header'
import { Hero } from './hero/hero';
import { Projets } from './projets/projets';
import { Footer } from './footer/footer';

@Component({
  imports: [RouterOutlet, Header, Hero, Projets, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Portfolio');
}
