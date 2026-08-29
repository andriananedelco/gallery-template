import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { IntersectionObserverDirective } from './intersection-observer.directive';

@Component({
  template: `<div appIntersectionObserver (intersect)="onIntersect()"></div>`,
  imports: [IntersectionObserverDirective]
})
class TestComponent {
  intersected = false;

  onIntersect(): void {
    this.intersected = true;
  }
}

describe('IntersectionObserverDirective', () => {
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestComponent]
    });

    fixture = TestBed.createComponent(TestComponent);
  });

  it('should create the directive and attach to elements', () => {
    fixture.detectChanges();
    const directiveEl = fixture.debugElement.query(By.directive(IntersectionObserverDirective));
    expect(directiveEl).toBeTruthy();
  });
});
