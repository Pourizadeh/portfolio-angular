import {
  AfterViewInit,
  Directive,
  ElementRef,
  OnDestroy,
  Renderer2
} from '@angular/core';

@Directive({
  selector: '[appReveal]'
})
export class Reveal implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    private renderer: Renderer2
  ) {
    // etat initial
    this.renderer.addClass(
      this.elementRef.nativeElement,
      'reveal'
    );
  }

  ngAfterViewInit(): void {
    const element = this.elementRef.nativeElement;

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.renderer.addClass(
            element,
            'reveal-visible'
          );

          this.observer?.unobserve(element);
        }
      },
      {
        threshold: 0.5
      }
    );

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}