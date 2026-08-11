import { Directive, ElementRef, HostListener, Input, inject } from '@angular/core';

/**
 * Usage in a template: <div appHighlight>...</div>
 * or with a custom color: <div appHighlight="#d0f0ff">...</div>
 */
@Directive({ selector: '[appHighlight]', standalone: true })
export class HighlightDirective {
  private el = inject(ElementRef<HTMLElement>);

  @Input('appHighlight') color = '#fff3cd';

  @HostListener('mouseenter')
  onEnter(): void {
    this.el.nativeElement.style.backgroundColor = this.color;
  }

  @HostListener('mouseleave')
  onLeave(): void {
    this.el.nativeElement.style.backgroundColor = '';
  }
}
