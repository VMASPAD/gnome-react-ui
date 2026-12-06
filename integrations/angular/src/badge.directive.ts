import { Directive, input } from '@angular/core';

export type GnomeBadgeVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'destructive'
  | 'outline';
export type GnomeBadgeSize = 'sm' | 'md' | 'lg';

/** <span gnomeBadge variant="success">Active</span> */
@Directive({
  selector: '[gnomeBadge]',
  host: {
    class: 'gnome-badge',
    '[class.gnome-badge--primary]': "variant() === 'primary'",
    '[class.gnome-badge--secondary]': "variant() === 'secondary'",
    '[class.gnome-badge--success]': "variant() === 'success'",
    '[class.gnome-badge--warning]': "variant() === 'warning'",
    '[class.gnome-badge--destructive]': "variant() === 'destructive'",
    '[class.gnome-badge--outline]': "variant() === 'outline'",
    '[class.gnome-badge--sm]': "size() === 'sm'",
    '[class.gnome-badge--lg]': "size() === 'lg'",
  },
})
export class GnomeBadge {
  readonly variant = input<GnomeBadgeVariant>('default');
  readonly size = input<GnomeBadgeSize>('md');
}
