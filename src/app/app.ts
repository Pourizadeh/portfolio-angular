import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from './sections/hero/hero';
import { Navbar } from './components/navbar/navbar';
import { About } from './sections/about/about';
import { Skills } from './sections/skills/skills';
import { Projects } from './sections/projects/projects';
import { Experience } from './sections/experience/experience';
import { Contact } from './sections/contact/contact';
import { Education } from './sections/education/education';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Hero,Navbar,About,Skills
    ,Projects,Experience,Contact,Education],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('portfolio-angular');
}
