import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-projet',
  styleUrl: './projet.css',
  templateUrl: './projet.html',
})
export class Projet {
  @Input() titre = ""
  @Input() description = "";
}
