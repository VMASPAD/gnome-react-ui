<script lang="ts">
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
    GnomeTabs,
  } from '../src';

  let name = $state('');
  let notifications = $state(true);
  let terms = $state(false);
  let tab = $state('overview');
  const tabs = [
    { value: 'overview', label: 'Overview' },
    { value: 'activity', label: 'Activity' },
    { value: 'billing', label: 'Billing', disabled: true },
  ];
</script>

<main class="gnome-root" style="padding: 2rem; min-block-size: 100vh">
  <GnomeCard style="max-inline-size: 28rem">
    <GnomeCardHeader>
      <GnomeCardTitle>Profile <GnomeBadge variant="success">Active</GnomeBadge></GnomeCardTitle>
      <GnomeCardDescription>Reference components for Svelte 5.</GnomeCardDescription>
    </GnomeCardHeader>
    <GnomeCardContent style="display: grid; gap: 1rem">
      <div class="gnome-field">
        <label class="gnome-label" for="name">Name</label>
        <GnomeInput id="name" bind:value={name} placeholder="Ada Lovelace" />
      </div>
      <div style="display: flex; align-items: center; gap: 0.75rem">
        <GnomeSwitch id="notify" bind:checked={notifications} />
        <label class="gnome-label" for="notify">Notifications</label>
      </div>
      <div style="display: flex; align-items: center; gap: 0.75rem">
        <GnomeCheckbox id="terms" bind:checked={terms} />
        <label class="gnome-label" for="terms">Accept terms</label>
      </div>
      <GnomeTabs bind:value={tab} items={tabs} label="Account sections">
        {#snippet panel(current)}
          {current === 'overview' ? 'Overview content.' : 'Activity content.'}
        {/snippet}
      </GnomeTabs>
    </GnomeCardContent>
    <GnomeCardFooter>
      <GnomeButton disabled={!terms}>Save</GnomeButton>
      <GnomeButton variant="ghost">Cancel</GnomeButton>
    </GnomeCardFooter>
  </GnomeCard>
</main>
