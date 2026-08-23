import { Component } from '@angular/core';
import { Language } from '../../services/language';
import { Reveal } from '../../directives/reveal';

type SkillUsageTranslationKey =
  | 'angularPortfolio'
  | 'agediFrontend'
  | 'agediBackend'
  | 'agediInternship'
  | 'androidExam'
  | 'healthDataProject'
  | 'sqlNoSql'
  | 'dataWarehouse'
  | 'webmaster';

interface SkillUsage {
  type: 'project' | 'experience';
  labelKey: SkillUsageTranslationKey;
  itemId: string;
}

interface Skill {
  name: string;
  usages: SkillUsage[];
}

@Component({
  selector: 'app-skills',
  imports: [Reveal],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  constructor(public languageService: Language) {}

  skills: Skill[] = [
    {
      name: 'Angular',
      usages: [
        {
          type: 'project',
          labelKey: 'angularPortfolio',
          itemId: 'project-angular-portfolio',
        },
        {
          type: 'experience',
          labelKey: 'agediFrontend',
          itemId: 'experience-frontend-internship',
        },
      ],
    },

    {
      name: 'Java',
      usages: [
        {
          type: 'project',
          labelKey: 'androidExam',
          itemId: 'project-Exam-Application',
        },
        {
          type: 'experience',
          labelKey: 'agediBackend',
          itemId: 'experience-frontend-internship',
        },
      ],
    },

    {
      name: 'Spring Boot',
      usages: [
        {
          type: 'experience',
          labelKey: 'agediBackend',
          itemId: 'experience-frontend-internship',
        },
      ],
    },

    {
      name: 'Python',
      usages: [
        {
          type: 'experience',
          labelKey: 'healthDataProject',
          itemId: 'experience-Etude-Benali',
        },
        {
          type: 'experience',
          labelKey: 'agediBackend',
          itemId: 'experience-frontend-internship',
        },
      ],
    },

    {
      name: 'Flask',
      usages: [
        {
          type: 'experience',
          labelKey: 'healthDataProject',
          itemId: 'experience-Etude-Benali',
        },
        {
          type: 'experience',
          labelKey: 'agediBackend',
          itemId: 'experience-frontend-internship',
        },
      ],
    },

    {
      name: 'PostgreSQL',
      usages: [
        {
          type: 'experience',
          labelKey: 'healthDataProject',
          itemId: 'experience-Etude-Benali',
        },
        {
          type: 'experience',
          labelKey: 'agediInternship',
          itemId: 'experience-frontend-internship',
        },
        {
          type: 'project',
          labelKey: 'sqlNoSql',
          itemId: 'project-Sql-NoSql',
        },
        {
          type: 'project',
          labelKey: 'dataWarehouse',
          itemId: 'project-Data-Warehouse',
        },
      ],
    },

    {
      name: 'REST API',
      usages: [
        {
          type: 'experience',
          labelKey: 'healthDataProject',
          itemId: 'experience-Etude-Benali',
        },
        {
          type: 'experience',
          labelKey: 'agediBackend',
          itemId: 'experience-frontend-internship',
        },
      ],
    },

    {
      name: 'Docker',
      usages: [
        {
          type: 'experience',
          labelKey: 'agediInternship',
          itemId: 'experience-frontend-internship',
        },
      ],
    },

    {
      name: 'Git / GitLab',
      usages: [
        {
          type: 'experience',
          labelKey: 'healthDataProject',
          itemId: 'experience-Etude-Benali',
        },
        {
          type: 'experience',
          labelKey: 'agediInternship',
          itemId: 'experience-frontend-internship',
        },
      ],
    },

    {
      name: 'Lit',
      usages: [
        {
          type: 'experience',
          labelKey: 'agediFrontend',
          itemId: 'experience-frontend-internship',
        },
      ],
    },

    {
      name: 'HTML / CSS / SCSS',
      usages: [
        {
          type: 'experience',
          labelKey: 'healthDataProject',
          itemId: 'experience-Etude-Benali',
        },
        {
          type: 'experience',
          labelKey: 'agediFrontend',
          itemId: 'experience-frontend-internship',
        },
        {
          type: 'experience',
          labelKey: 'webmaster',
          itemId: 'experience-Webmaster',
        },
        {
          type: 'project',
          labelKey: 'angularPortfolio',
          itemId: 'project-angular-portfolio',
        },
      ],
    },

    {
      name: 'TypeScript',
      usages: [
        {
          type: 'project',
          labelKey: 'angularPortfolio',
          itemId: 'project-angular-portfolio',
        },
        {
          type: 'experience',
          labelKey: 'agediFrontend',
          itemId: 'experience-frontend-internship',
        },
      ],
    },
  ];

  selectedSkill: Skill | null = null;

  selectSkill(skill: Skill) {
    this.selectedSkill = skill;
  }

  goToUsage(usage: SkillUsage) {
    const element = document.getElementById(usage.itemId);

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });

      element.classList.add('usage-highlight');

      setTimeout(() => {
        element.classList.remove('usage-highlight');
      }, 1800);
    }
  }
}