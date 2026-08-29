import {Directive, ElementRef, inject, OnDestroy, output} from '@angular/core';

@Directive({
  selector: '[appIntersectionObserver]',
  standalone: true
})
export class IntersectionObserverDirective implements OnDestroy {
  readonly intersect = output<void>();

  private readonly el = inject(ElementRef);
  private observer?: IntersectionObserver;

  constructor() {
    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        this.intersect.emit();
      }
    }, {
      root: null,
      rootMargin: '200px',
      threshold: 0.1
    });

    this.observer.observe(this.el.nativeElement);
  }

  public ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
