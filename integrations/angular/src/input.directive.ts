import { Directive, input } from '@angular/core';

/** <input gnomeInput id="name" [invalid]="hasError" /> — works with ngModel / reactive forms. */
@Directive({
  selector: 'input[gnomeInput]',
  host: {
    class: 'gnome-input',
    '[attr.aria-invalid]': "invalid() ? 'true' : null",
    '[attr.data-invalid]': "invalid() ? '' : null",
  },
})
export class GnomeInput {
  readonly invalid = input(false);
}
