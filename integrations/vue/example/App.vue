<script setup lang="ts">
import { ref } from 'vue';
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

const name = ref('');
const notifications = ref(true);
const terms = ref(false);
const tab = ref('overview');
const tabs = [
  { value: 'overview', label: 'Overview' },
  { value: 'activity', label: 'Activity' },
  { value: 'billing', label: 'Billing', disabled: true },
];
</script>

<template>
  <main class="gnome-root" style="padding: 2rem; min-block-size: 100vh">
    <GnomeCard style="max-inline-size: 28rem">
      <GnomeCardHeader>
        <GnomeCardTitle>Profile <GnomeBadge variant="success">Active</GnomeBadge></GnomeCardTitle>
        <GnomeCardDescription>Reference components for Vue 3.</GnomeCardDescription>
      </GnomeCardHeader>
      <GnomeCardContent style="display: grid; gap: 1rem">
        <div class="gnome-field">
          <label class="gnome-label" for="name">Name</label>
          <GnomeInput id="name" v-model="name" placeholder="Ada Lovelace" />
        </div>
        <div style="display: flex; align-items: center; gap: 0.75rem">
          <GnomeSwitch id="notify" v-model="notifications" />
          <label class="gnome-label" for="notify">Notifications</label>
        </div>
        <div style="display: flex; align-items: center; gap: 0.75rem">
          <GnomeCheckbox id="terms" v-model="terms" />
          <label class="gnome-label" for="terms">Accept terms</label>
        </div>
        <GnomeTabs v-model="tab" :items="tabs" label="Account sections">
          <template #overview>Overview content.</template>
          <template #activity>Activity content.</template>
        </GnomeTabs>
      </GnomeCardContent>
      <GnomeCardFooter>
        <GnomeButton :disabled="!terms">Save</GnomeButton>
        <GnomeButton variant="ghost">Cancel</GnomeButton>
      </GnomeCardFooter>
    </GnomeCard>
  </main>
</template>
