import { Component } from '@angular/core';
import { Language } from '../../services/language';
import { Reveal } from '../../directives/reveal';

interface EducationItem {
  id: string;
  translationKey:
    | 'butDataScience'
    | 'masterEmbeddedSystems'
    | 'softwareEngineering';
  period: string;
}

@Component({
  selector: 'app-education',
  imports: [Reveal],
  templateUrl: './education.html',
  styleUrl: './education.scss',
})
export class Education {
  constructor(public languageService: Language) {}

  educations: EducationItem[] = [
    {
      id: 'but-data-science',
      translationKey: 'butDataScience',
      period: '2025–2026',
    },
    {
      id: 'master-embedded-systems',
      translationKey: 'masterEmbeddedSystems',
      period: '2024–2025',
    },
    {
      id: 'software-engineering',
      translationKey: 'softwareEngineering',
      period: '2013–2018',
    },
  ];
}