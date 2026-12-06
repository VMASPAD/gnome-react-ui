import { Directive, effect, ElementRef, inject, input } from '@angular/core';

/**
 * Styles a native checkbox. Use `[(ngModel)]`, `formControlName` or `[checked]`/`(change)` as usual.
 * <input type="checkbox" gnomeCheckbox id="terms" [indeterminate]="partial" />
 */
@Directive({
  selector: 'input[type=checkbox][gnomeCheckbox]',
  host: {
    class: 'gnome-checkbox',
    '[attr.data-indeterminate]': "indeterminate() ? '' : null",
  },
})
export class GnomeCheckbox {
  readonly indeterminate = input(false);
  private readonly el = inject<ElementRef<HTMLInputElement>>(ElementRef);

  constructor() {
    // `indeterminate` is a DOM property, not an HTML attribute.
    effect(() => {
      this.el.nativeElement.indeterminate = this.indeterminate();
    });
  }
}
