<script setup>
const { className, label = "Status", size = "Small", tone = "Secondary" } = defineProps(['className', 'label', 'size', 'tone']);
const isSmallAndSecondary = size === "Small" && tone === "Secondary";
</script>

<template>
  <div :class="className || `content-stretch flex gap-[var(--spacing-8,8px)] h-[var(--height-badge-small,24px)] items-center px-[var(--spacing-8,8px)] py-[var(--spacing-4,4px)] relative rounded-[var(--radius-full,9999px)] ${isSmallAndSecondary ? &quot;bg-[var(--accent-secondary-surface,#fff5ef)]&quot; : &quot;bg-[var(--feedback-success-surface,#f0fdf4)]&quot;}`" :id="isSmallAndSecondary ? &quot;node-18_217&quot; : &quot;node-18_213&quot;">
    <p v-if="size === &quot;Small&quot; &amp;&amp; tone === &quot;Success&quot;" class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--feedback-success,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="18:214">{{ label }}</p>
    <p v-if="isSmallAndSecondary" class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--accent-secondary,#bf5c33)] tracking-[0.1px] whitespace-nowrap" data-node-id="18:218">{{ label }}</p>
  </div>
</template>
