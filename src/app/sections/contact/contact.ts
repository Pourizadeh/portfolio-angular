import { Component } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Language } from '../../services/language';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  submitted = false;
  submitError = false;
  isSending = false;

  contactForm;

  constructor(
    private fb: FormBuilder,
    public languageService: Language
  ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  async onSubmit() {
    if (this.contactForm.invalid || this.isSending) {
      return;
    }

    this.isSending = true;
    this.submitted = false;
    this.submitError = false;

    try {
      const response = await fetch(
        'https://formspree.io/f/xqpzognp',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(this.contactForm.value),
        }
      );

      if (!response.ok) {
        throw new Error('Message could not be sent.');
      }

      this.submitted = true;
      this.contactForm.reset();

      setTimeout(() => {
        this.submitted = false;
      }, 3000);

    } catch (error) {
      console.error(error);
      this.submitError = true;

    } finally {
      this.isSending = false;
    }
  }
}