import { Component } from '@angular/core';
import { Language } from '../../services/language';
import { Reveal } from '../../directives/reveal';

interface Project {
  id: string;

  translationKey:
    | 'examApplication'
    | 'angularPortfolio'
    | 'sqlNoSql'
    | 'dataWarehouse';

  technologies: string[];
  githubUrl: string;
}

@Component({
  selector: 'app-projects',
  imports: [Reveal],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  constructor(public languageService: Language) {}

  projects: Project[] = [
    
    {
      id: 'angular-portfolio',
      translationKey: 'angularPortfolio',
      technologies: ['Angular', 'TypeScript', 'SCSS'],
      githubUrl: 'https://github.com/Pourizadeh/Pourizadeh.github.io',
    },

    {
      id: 'Sql-NoSql',
      translationKey: 'sqlNoSql',
      technologies: ['PostgreSQL', 'MongoDB'],
      githubUrl: 'https://github.com/Pourizadeh',
    },

    {
      id: 'Data-Warehouse',
      translationKey: 'dataWarehouse',
      technologies: ['PostgreSQL', 'Power BI'],
      githubUrl: 'https://github.com/Pourizadeh',
    },
    {
      id: 'Exam-Application',
      translationKey: 'examApplication',
      technologies: ['Java', 'Android', 'PHP'],
      githubUrl: 'https://github.com/Pourizadeh/Exam-Android-Application_Java',
    },

  ];
}