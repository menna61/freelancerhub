<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import WorkspaceIcon from './WorkspaceIcon.vue';

const props = defineProps({ content: { type: Object, required: true } });
const emit = defineEmits(['close']);
const panel = ref();
const active = ref(0);
const position = ref({ visibility: 'hidden' });

function align() {
  if (!props.content.anchor.isConnected) return emit('close', false);
  const anchor = props.content.anchor.getBoundingClientRect();
  const { width } = panel.value.getBoundingClientRect();
  const height = panel.value.scrollHeight + 2;
  const padding = 12;
  const gap = 7;
  const viewport = document.documentElement;
  if (anchor.bottom <= 0 || anchor.top >= viewport.clientHeight) return emit('close', false);
  const below = viewport.clientHeight - anchor.bottom - gap;
  const above = anchor.top - gap;
  const preferAbove = below < height + padding && above > below;
  const available = preferAbove ? above : below;
  const maxHeight = Math.max(42, available - padding);
  const left = Math.max(padding, Math.min(anchor.right - width, viewport.clientWidth - width - padding));
  const top = preferAbove ? Math.max(padding, anchor.top - gap - Math.min(height, maxHeight)) : anchor.bottom + gap;
  position.value = { left: left + 'px', top: top + 'px', maxHeight: maxHeight + 'px' };
}

function outside(event) {
  if (!panel.value.contains(event.target) && !props.content.anchor.contains(event.target)) emit('close', false);
}

function focusItem(index) {
  active.value = index;
  panel.value.querySelectorAll('[role="menuitem"]')[index]?.focus();
}

function handleKeys(event) {
  const count = props.content.choices.length;
  if (event.key === 'Escape' || event.key === 'Tab') {
    if (event.key === 'Escape') event.preventDefault();
    emit('close', true);
    return;
  }
  const targets = { ArrowDown: (active.value + 1) % count, ArrowUp: (active.value + count - 1) % count, Home: 0, End: count - 1 };
  if (!Object.hasOwn(targets, event.key)) return;
  event.preventDefault();
  focusItem(targets[event.key]);
}

function choose(action) {
  emit('close', true);
  action();
}

onMounted(async () => {
  align();
  document.addEventListener('pointerdown', outside);
  window.addEventListener('resize', align);
  window.addEventListener('scroll', align, true);
  await nextTick();
  if (panel.value) focusItem(0);
});

onUnmounted(() => {
  document.removeEventListener('pointerdown', outside);
  window.removeEventListener('resize', align);
  window.removeEventListener('scroll', align, true);
});
</script>

<template>
  <Teleport to="body">
    <div id="workspace-menu" ref="panel" class="workspace-menu" :style="position" role="menu" :aria-label="content.title" @keydown="handleKeys">
      <div class="workspace-menu-heading" role="presentation">
        <span v-if="content.avatar" class="workspace-menu-avatar">{{ content.avatar }}</span>
        <div><strong>{{ content.title }}</strong><small v-if="content.detail">{{ content.detail }}</small></div>
      </div>
      <div v-if="content.activity?.length" class="menu-activity" role="presentation">
        <div v-for="item in content.activity" :key="item.id" class="menu-activity-item">
          <span class="menu-icon" :class="item.tone"><WorkspaceIcon :name="item.tone === 'success' ? 'check' : 'info'" /></span>
          <span><strong>{{ item.title }}</strong><small v-if="item.detail">{{ item.detail }}</small></span>
        </div>
      </div>
      <div class="workspace-menu-options" role="presentation">
        <button v-for="([name, action, icon, detail], index) in content.choices" :key="name" type="button" role="menuitem" :tabindex="active === index ? 0 : -1" @focus="active = index" @click="choose(action)">
          <span v-if="icon" class="menu-icon"><WorkspaceIcon :name="icon" /></span>
          <span class="workspace-menu-option-copy"><strong>{{ name }}</strong><small v-if="detail">{{ detail }}</small></span>
          <WorkspaceIcon name="chevron" class="workspace-menu-chevron" />
        </button>
      </div>
    </div>
  </Teleport>
</template>
