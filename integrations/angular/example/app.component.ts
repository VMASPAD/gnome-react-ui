import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  GnomeBadge,
  GnomeButton,
  GnomeCard,
  GnomeCardContent,
  GnomeCardDescription,
  GnomeCardFooter,
  GnomeCardHeader,
  GnomeCardTitle,
  GnomeCheckbox,
  GnomeInput,
  GnomeSwitch,
  GnomeTabPanel,
  GnomeTabs,
  type GnomeTabItem,
} from '../src';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    GnomeBadge,
    GnomeButton,
    GnomeCard,
    GnomeCardContent,
    GnomeCardDescription,
    GnomeCardFooter,
    GnomeCardHeader,
    GnomeCardTitle,
    GnomeCheckbox,
    GnomeInput,
    GnomeSwitch,
    GnomeTabPanel,
    GnomeTabs,
  ],
  template: `
    <main class="gnome-root" style="padding: 2rem; min-block-size: 100vh">
      <div gnomeCard style="max-inline-size: 28rem">
        <div gnomeCardHeader>
          <h2 gnomeCardTitle>Profile <span gnomeBadge variant="success">Active</span></h2>
          <p gnomeCardDescription>Reference components for Angular.</p>
        </div>
        <div gnomeCardContent style="display: grid; gap: 1rem">
          <div class="gnome-field">
            <label class="gnome-label" for="name">Name</label>
            <input gnomeInput id="name" placeholder="Ada Lovelace" (input)="name.set($any($event.target).value)" />
          </div>
          <div style="display: flex; align-items: center; gap: 0.75rem">
            <gnome-switch inputId="notify" [(checked)]="notifications" />
            <label class="gnome-label" for="notify">Notifications</label>
          </div>
          <div style="display: flex; align-items: center; gap: 0.75rem">
            <input type="checkbox" gnomeCheckbox id="terms" (change)="terms.set($any($event.target).checked)" />
            <label class="gnome-label" for="terms">Accept terms</label>
          </div>
          <gnome-tabs [items]="tabs" [(value)]="tab" label="Account sections">
            <gnome-tab-panel value="overview">Overview content.</gnome-tab-panel>
            <gnome-tab-panel value="activity">Activity content.</gnome-tab-panel>
          </gnome-tabs>
        </div>
        <div gnomeCardFooter>
          <button gnomeButton [disabled]="!terms()">Save</button>
          <button gnomeButton variant="ghost">Cancel</button>
        </div>
      </div>
    </main>
  `,
})
export class AppComponent {
  protected readonly name = signal('');
  protected readonly notifications = signal(true);
  protected readonly terms = signal(false);
  protected readonly tab = signal('overview');
  protected readonly tabs: GnomeTabItem[] = [
    { value: 'overview', label: 'Overview' },
    { value: 'activity', label: 'Activity' },
    { value: 'billing', label: 'Billing', disabled: true },
  ];
}
