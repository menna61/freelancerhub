<script setup>
const imgIcon1 = import.meta.env.BASE_URL + 'assets/bf36c39c-024b-4a71-9d84-a89e0f5ad4f1.svg';
const { className, helperText = "Add a clear, helpful description.", label = "Search workspace", showHelper = false, showLabel = false, size = "Medium", state = "Default", value = "Search clients…" } = defineProps(['className', 'helperText', 'label', 'showHelper', 'showLabel', 'size', 'state', 'value']);
</script>

<template>
  <div :class="className || &quot;content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative rounded-[8px] w-[256px]&quot;" data-node-id="19:264">
    <p v-if="showLabel" class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="19:265">{{ label }}</p>
    <div class="bg-[var(--surface-primary,white)] border-[length:var(--border-thin,1px)] border-[var(--border-subtle,#e2e8f0)] border-solid content-stretch flex gap-[var(--spacing-8,8px)] h-[40px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-8,8px)] relative rounded-[8px] shrink-0 w-full" data-node-id="19:266" data-name="Input container">
      <div class="relative shrink-0 size-[20px]" data-node-id="19:267" data-name="Icon">
        <div class="absolute inset-[-1.25%_-2.5%]">
          <img alt="" class="block max-w-none size-full" :src="imgIcon1" />
        </div>
      </div>
      <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="19:269">{{ value }}</p>
    </div>
    <p v-if="showHelper" class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-tertiary,#64748b)] tracking-[0.1px] w-[320px]" data-node-id="19:270">{{ helperText }}</p>
  </div>
</template>
