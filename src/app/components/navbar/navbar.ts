import { AfterViewInit, Component, signal } from '@angular/core';
import { Language } from '../../services/language';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements AfterViewInit {
  activeSection = signal('hero');
  isDarkMode = signal(true);

  constructor(public languageService: Language) {
    document.body.classList.add('dark-theme');
  }

  ngAfterViewInit() {
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.activeSection.set(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  toggleTheme() {
    this.isDarkMode.update((value) => !value);

    document.body.classList.toggle(
      'dark-theme',
      this.isDarkMode()
    );
  }
}