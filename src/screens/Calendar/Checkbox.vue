<script setup>
const imgIcon = import.meta.env.BASE_URL + 'assets/667146fb-56cb-4a20-982a-2f392be0435c.svg';
const { className, label = "Remember my preference", showLabel = true, size = "Medium", state = "Default", value = "Checked" } = defineProps(['className', 'label', 'showLabel', 'size', 'state', 'value']);
</script>

<template>
  <div :class="className || &quot;content-stretch flex gap-[var(--spacing-8,8px)] items-center px-[var(--spacing-0,0px)] py-[var(--spacing-8,8px)] relative rounded-[var(--radius-medium,16px)]&quot;" data-node-id="18:87">
    <div class="bg-[var(--action-primary,#6a59f8)] content-stretch flex gap-[var(--spacing-0,0px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-small,8px)] shrink-0 size-[20px]" data-node-id="18:88" data-name="Control">
      <div class="relative shrink-0 size-[16px]" data-node-id="18:89" data-name="Icon">
        <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIcon" />
      </div>
    </div>
    <p v-if="showLabel" class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="18:91">{{ label }}</p>
  </div>
</template>
