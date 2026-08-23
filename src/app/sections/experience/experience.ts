import { Component } from '@angular/core';
import { Language } from '../../services/language';
import { Reveal } from '../../directives/reveal';

interface ExperienceItem {
  id: string;
  translationKey:
    | 'studyProject'
    | 'agediInternship'
    | 'webmaster'
    | 'universityInternship';
  period: string;
  current: boolean;
}

@Component({
  selector: 'app-experience',
  imports: [Reveal],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  constructor(public languageService: Language) {}

  experiences: ExperienceItem[] = [
    {
      id: 'Etude-Benali',
      translationKey: 'studyProject',
      period: '2026',
      current: true,
    },
    {
      id: 'frontend-internship',
      translationKey: 'agediInternship',
      period: '2026',
      current: false,
    },
    {
      id: 'Webmaster',
      translationKey: 'webmaster',
      period: '2018–2022',
      current: false,
    },
    {
      id: 'Stage-Licence',
      translationKey: 'universityInternship',
      period: '2017',
      current: false,
    },
  ];
}