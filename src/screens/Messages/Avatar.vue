<script setup>
const { className, initials = "AM", size = "Medium", status = "Default" } = defineProps(['className', 'initials', 'size', 'status']);
</script>

<template>
  <div :class="className || &quot;bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] size-[var(--height-medium,40px)]&quot;" data-node-id="18:307">
    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-brand,#533cd6)] whitespace-nowrap" data-node-id="18:308">{{ initials }}</p>
  </div>
</template>
