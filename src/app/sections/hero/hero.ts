import { Component, signal } from '@angular/core';
import { Language } from '../../services/language';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-hero',
  imports: [Reveal],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  mouseX = signal(50);
  mouseY = signal(50);

  constructor(public languageService: Language) {}

  onMouseMove(event: MouseEvent) {
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    this.mouseX.set(x);
    this.mouseY.set(y);
  }
}