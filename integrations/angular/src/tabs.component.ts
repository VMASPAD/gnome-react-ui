import { ChangeDetectionStrategy, Component, computed, inject, input, model } from '@angular/core';

export interface GnomeTabItem {
  value: string;
  label: string;
  disabled?: boolean;
}

let nextId = 0;

/**
 * <gnome-tabs [items]="items" [(value)]="tab" label="Account sections">
 *   <gnome-tab-panel value="overview">Overview</gnome-tab-panel>
 * </gnome-tabs>
 *
 * WAI-ARIA tabs pattern: roving tabindex, arrow keys / Home / End, automatic activation.
 */
@Component({
  selector: 'gnome-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="gnome-tabs-list" role="tablist" [attr.aria-label]="label()" (keydown)="onKeydown($event)">
      @for (item of items(); track item.value) {
        <button
          type="button"
          role="tab"
          class="gnome-tab"
          [id]="tabId(item.value)"
          [attr.aria-selected]="item.value === value()"
          [attr.aria-controls]="panelId(item.value)"
          [attr.tabindex]="item.value === value() ? 0 : -1"
          [attr.data-selected]="item.value === value() ? '' : null"
          [disabled]="!!item.disabled"
          (click)="select(item.value)"
        >
          {{ item.label }}
        </button>
      }
    </div>
    <ng-content />
  `,
  host: { class: 'gnome-tabs' },
})
export class GnomeTabs {
  readonly items = input.required<GnomeTabItem[]>();
  readonly value = model.required<string>();
  /** Accessible name for the tab list. */
  readonly label = input<string | null>(null);

  private readonly uid = `gnome-tabs-${nextId++}`;
  private readonly enabled = computed(() => this.items().filter((i) => !i.disabled));

  tabId(value: string) {
    return `${this.uid}-tab-${value}`;
  }
  panelId(value: string) {
    return `${this.uid}-panel-${value}`;
  }

  protected select(value: string, focus = false) {
    this.value.set(value);
    if (focus) queueMicrotask(() => document.getElementById(this.tabId(value))?.focus());
  }

  protected onKeydown(event: KeyboardEvent) {
    const list = this.enabled();
    const index = list.findIndex((i) => i.value === this.value());
    const rtl = getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl';
    const next = rtl ? 'ArrowLeft' : 'ArrowRight';
    const prev = rtl ? 'ArrowRight' : 'ArrowLeft';
    let target: GnomeTabItem | undefined;
    if (event.key === next) target = list[(index + 1) % list.length];
    else if (event.key === prev) target = list[(index - 1 + list.length) % list.length];
    else if (event.key === 'Home') target = list[0];
    else if (event.key === 'End') target = list[list.length - 1];
    if (!target) return;
    event.preventDefault();
    this.select(target.value, true);
  }
}

@Component({
  selector: 'gnome-tab-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-content />`,
  host: {
    class: 'gnome-tab-panel',
    role: 'tabpanel',
    tabindex: '0',
    '[hidden]': '!active()',
    '[attr.id]': 'tabs.panelId(value())',
    '[attr.aria-labelledby]': 'tabs.tabId(value())',
  },
})
export class GnomeTabPanel {
  readonly value = input.required<string>();
  protected readonly tabs = inject(GnomeTabs);
  protected readonly active = computed(() => this.tabs.value() === this.value());
}
