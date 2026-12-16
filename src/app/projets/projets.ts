import { Component } from '@angular/core';
import { Projet } from '../projet/projet';

@Component({
  imports: [Projet],
  selector: 'app-projets',
  styleUrl: './projets.css',
  templateUrl: './projets.html',
})
export class Projets {}
