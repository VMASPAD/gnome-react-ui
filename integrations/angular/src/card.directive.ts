import { Directive, input } from '@angular/core';

export type GnomeCardVariant = 'default' | 'ghost' | 'outlined' | 'filled';

/** <div gnomeCard variant="outlined"> ... </div> */
@Directive({
  selector: '[gnomeCard]',
  host: {
    class: 'gnome-card',
    '[class.gnome-card--ghost]': "variant() === 'ghost'",
    '[class.gnome-card--outlined]': "variant() === 'outlined'",
    '[class.gnome-card--filled]': "variant() === 'filled'",
  },
})
export class GnomeCard {
  readonly variant = input<GnomeCardVariant>('default');
}

@Directive({ selector: '[gnomeCardHeader]', host: { class: 'gnome-card-header' } })
export class GnomeCardHeader {}

/** Use on a heading element that fits your outline, e.g. `<h2 gnomeCardTitle>`. */
@Directive({ selector: '[gnomeCardTitle]', host: { class: 'gnome-card-title' } })
export class GnomeCardTitle {}

@Directive({ selector: '[gnomeCardDescription]', host: { class: 'gnome-card-description' } })
export class GnomeCardDescription {}

@Directive({ selector: '[gnomeCardContent]', host: { class: 'gnome-card-content' } })
export class GnomeCardContent {}

@Directive({ selector: '[gnomeCardFooter]', host: { class: 'gnome-card-footer' } })
export class GnomeCardFooter {}
