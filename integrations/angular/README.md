# gnome-ui reference components for Angular

> **Reference implementation (CSS + components, not Base UI behavior).** Base UI is React-only, so there is no
> Angular port of `gnome-ui`. These standalone, signal-based building blocks reproduce the look of gnome-ui with
> [`public/gnome-ui.css`](../../public/gnome-ui.css) and implement the accessibility patterns by hand.
> Copy them into your project. They are not published to npm.

Written for Angular 20+ (signal `input()`, `model()`, host bindings, `@for`/`@if`). Verified with Angular 22.

## Included

Style directives on native elements (they keep native keyboard and form behavior):

| Selector | Notes |
| :--- | :--- |
| `button[gnomeButton]`, `a[gnomeButton]` | `variant`, `size`, `iconOnly`, `type`, `disabled` |
| `[gnomeBadge]` | `variant`, `size` |
| `[gnomeCard]`, `[gnomeCardHeader]`, `[gnomeCardTitle]`, `[gnomeCardDescription]`, `[gnomeCardContent]`, `[gnomeCardFooter]` | card parts |
| `input[gnomeInput]` | `invalid`; works with `ngModel` and reactive forms |
| `input[type=checkbox][gnomeCheckbox]` | `indeterminate` |

Components: `<gnome-switch>` (`[(checked)]`, `disabled`, `inputId`, `ariaLabel`) and `<gnome-tabs>` + `<gnome-tab-panel>`.

## Use

Copy `src/` into your app, add `gnome-ui.css` to `angular.json` `styles` (or a `<link>` in `index.html`) and put `class="gnome-root"` on your root element.

```ts
import { Component, signal } from '@angular/core';
import { GnomeButton, GnomeSwitch, GnomeTabs, GnomeTabPanel } from './gnome';

@Component({
  selector: 'app-settings',
  imports: [GnomeButton, GnomeSwitch, GnomeTabs, GnomeTabPanel],
  template: `
    <gnome-switch inputId="notify" [(checked)]="notifications" />
    <label class="gnome-label" for="notify">Notifications</label>

    <gnome-tabs [items]="items" [(value)]="tab" label="Sections">
      <gnome-tab-panel value="overview">Overview content</gnome-tab-panel>
      <gnome-tab-panel value="activity">Activity content</gnome-tab-panel>
    </gnome-tabs>

    <button gnomeButton variant="outline" size="sm">Save</button>
  `,
})
export class Settings {
  notifications = signal(true);
  tab = signal('overview');
  items = [{ value: 'overview', label: 'Overview' }, { value: 'activity', label: 'Activity' }];
}
```

A full example is in [`example/app.component.ts`](./example/app.component.ts).

## Accessibility notes

- Switch renders `<button role="switch" aria-checked>`; checkbox is the native input.
- Tabs follow the WAI-ARIA tabs pattern (roving `tabindex`, Arrow keys RTL aware, Home/End, automatic activation).
- Use a heading level that fits your page for `gnomeCardTitle` (`<h2 gnomeCardTitle>`).

## Validation

Compiled with `@angular/compiler-cli` 22 (`ngc -p tsconfig.json --noEmit`, `strictTemplates: true`) in an isolated scratch project: 0 errors, and an intentionally wrong `variant` is rejected by template type checking.
The code was not bundled with the Angular CLI, not run in a browser and not covered by unit tests. `gnome-switch` does not implement `ControlValueAccessor` (use `[(checked)]`).

## Limitations

No overlays, no `ControlValueAccessor` for the switch, no Base UI behavior.
