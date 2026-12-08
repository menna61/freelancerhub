<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { forms } from './actions.js';

const props = defineProps({
  content: { type: Object, required: true },
  clients: { type: Array, required: true },
  projects: { type: Array, required: true },
});
const emit = defineEmits(['close', 'save']);
const modal = ref();
const form = computed(() => forms[props.content.kind]);
const selectedFiles = ref([]);
const priorFocus = document.activeElement;

function choices(field) {
  if (field.type === 'client') return props.clients;
  if (field.type === 'project') return props.projects;
  return field.options;
}

function submit(event) {
  const data = Object.fromEntries(new FormData(event.currentTarget));
  for (const field of form.value.fields) {
    if (field.type === 'file') continue;
    data[field.name] = String(data[field.name] ?? '').trim();
    const input = event.currentTarget.elements.namedItem(field.name);
    if (!field.optional && !data[field.name]) {
      input.setCustomValidity('Please enter ' + field.label.toLowerCase() + '.');
      input.reportValidity();
      return;
    }
  }
  emit('save', form.value, data, selectedFiles.value);
}

onMounted(() => {
  modal.value.showModal();
  modal.value.querySelector('[data-initial-focus]')?.focus();
});
onUnmounted(() => { if (priorFocus?.isConnected) priorFocus.focus({ preventScroll: true }); });
</script>

<template>
  <dialog
    ref="modal"
    class="workspace-dialog"
    aria-labelledby="dialog-title"
    aria-describedby="dialog-description"
    @cancel.prevent="emit('close')"
    @click.self="emit('close')"
  >
    <div class="dialog-content">
      <header class="dialog-header">
        <div>
          <h2 id="dialog-title">{{ form?.title || content.title }}</h2>
          <p id="dialog-description">{{ form?.detail || content.detail }}</p>
        </div>
        <button class="dialog-close" type="button" aria-label="Close dialog" @click="emit('close')">×</button>
      </header>
      <form v-if="form" class="action-form" @submit.prevent="submit">
        <div class="form-fields">
          <label v-for="(field, index) in form.fields" :key="field.name" :class="{ 'field-wide': field.wide }">
            <span :id="'field-label-' + field.name">{{ field.label }} <span v-if="field.optional" class="optional-label">Optional</span></span>
            <textarea v-if="field.type === 'textarea'" :name="field.name" rows="4" :required="!field.optional" :value="content.defaults?.[field.name]" @input="$event.target.setCustomValidity('')" />
            <select v-else-if="choices(field)" :name="field.name" :aria-labelledby="'field-label-' + field.name" :required="!field.optional" :value="content.defaults?.[field.name] ?? (field.type === 'select' ? choices(field)[0] : '')" :data-initial-focus="index === 0 ? '' : null">
              <option v-if="field.type !== 'select'" value="" disabled>Select {{ field.label.toLowerCase() }}</option>
              <option v-for="choice in choices(field)" :key="choice">{{ choice }}</option>
            </select>
            <template v-else-if="field.type === 'file'">
              <input type="file" :name="field.name" multiple required data-initial-focus @change="selectedFiles = [...$event.target.files]" />
              <small v-if="selectedFiles.length">{{ selectedFiles.length }} {{ selectedFiles.length === 1 ? 'file' : 'files' }} selected</small>
            </template>
            <input v-else :type="field.type" :name="field.name" :value="content.defaults?.[field.name]" :placeholder="field.placeholder" :required="!field.optional" :min="field.type === 'number' ? 0.01 : undefined" :step="field.type === 'number' ? 0.01 : undefined" :data-initial-focus="index === 0 ? '' : null" @input="$event.target.setCustomValidity('')" />
          </label>
        </div>
        <footer class="dialog-footer">
          <button class="action-button" type="button" @click="emit('close')">Cancel</button>
          <button class="action-button primary" type="submit">{{ form.submit }}</button>
        </footer>
      </form>
      <div v-else-if="content.choices?.length" class="dialog-choices">
        <button v-for="[name, action] in content.choices" :key="name" type="button" @click="emit('close'); action()">
          <span>{{ name }}</span><span aria-hidden="true">›</span>
        </button>
      </div>
    </div>
  </dialog>
</template>
