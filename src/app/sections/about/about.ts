import { Component } from '@angular/core';
import { Language } from '../../services/language';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  constructor(public languageService: Language) {}
}