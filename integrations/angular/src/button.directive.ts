import { Directive, ElementRef, inject, input } from '@angular/core';

export type GnomeButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
export type GnomeButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Styles a native `<button>` (or `<a>`) with gnome-ui.css.
 * Keeping the native element preserves keyboard, form and focus behavior.
 *
 * <button gnomeButton variant="secondary" size="sm">Save</button>
 */
@Directive({
  selector: 'button[gnomeButton], a[gnomeButton]',
  host: {
    class: 'gnome-button',
    '[class.gnome-button--secondary]': "variant() === 'secondary'",
    '[class.gnome-button--outline]': "variant() === 'outline'",
    '[class.gnome-button--ghost]': "variant() === 'ghost'",
    '[class.gnome-button--destructive]': "variant() === 'destructive'",
    '[class.gnome-button--xs]': "size() === 'xs'",
    '[class.gnome-button--sm]': "size() === 'sm'",
    '[class.gnome-button--lg]': "size() === 'lg'",
    '[class.gnome-button--xl]': "size() === 'xl'",
    '[class.gnome-button--icon]': 'iconOnly()',
    '[attr.data-disabled]': "disabled() ? '' : null",
    '[attr.type]': "isLink ? null : type()",
    '[attr.disabled]': "!isLink && disabled() ? '' : null",
    '[attr.aria-disabled]': "isLink && disabled() ? 'true' : null",
    '[attr.tabindex]': "isLink && disabled() ? -1 : null",
  },
})
export class GnomeButton {
  readonly variant = input<GnomeButtonVariant>('primary');
  readonly size = input<GnomeButtonSize>('md');
  /** Square button for icon-only content (remember to set `aria-label`). */
  readonly iconOnly = input(false);
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input(false);

  /** Links cannot be natively disabled, so they use aria-disabled + tabindex. */
  protected readonly isLink = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName === 'A';
}
