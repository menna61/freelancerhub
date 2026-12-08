<script setup>
import IconMoreHorizontal from './IconMoreHorizontal.vue';
const { className, event = "Client call", time = "9:00 AM" } = defineProps(['className', 'event', 'time']);
</script>

<template>
  <div :class="className || &quot;content-stretch flex gap-[10px] h-[66px] items-center relative w-[280px]&quot;" data-node-id="289:576" data-name="Calendar / Agenda row">
    <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[64px]" data-node-id="289:577" data-name="Time">
      <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="289:578">{{ time }}</p>
    </div>
    <div class="bg-[var(--action-primary,#6a59f8)] h-[38px] relative rounded-[2px] shrink-0 w-[3px]" data-node-id="289:579" data-name="Category indicator" />
    <div class="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic overflow-clip relative whitespace-nowrap" data-node-id="289:580" data-name="Details">
      <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="289:581">{{ event }}</p>
      <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="289:582">Flowly workspace · 1 hour</p>
    </div>
    <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
  </div>
</template>
