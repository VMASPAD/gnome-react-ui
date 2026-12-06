import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

/**
 * <gnome-switch inputId="notify" [(checked)]="on" /> <label for="notify">Notifications</label>
 *
 * Renders a real <button role="switch">, so Space/Enter work natively and `<label for>` is supported
 * through `inputId`. Provide `ariaLabel` when there is no visible label.
 */
@Component({
  selector: 'gnome-switch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      role="switch"
      class="gnome-switch"
      [id]="inputId()"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-checked]="checked()"
      [disabled]="disabled()"
      [attr.data-checked]="checked() ? '' : null"
      [attr.data-disabled]="disabled() ? '' : null"
      (click)="toggle()"
    >
      <span class="gnome-switch-thumb" aria-hidden="true"></span>
    </button>
  `,
  host: { style: 'display: inline-flex' },
})
export class GnomeSwitch {
  readonly checked = model(false);
  readonly disabled = input(false);
  readonly inputId = input<string | null>(null);
  readonly ariaLabel = input<string | null>(null);

  protected toggle() {
    if (!this.disabled()) this.checked.update((v) => !v);
  }
}
