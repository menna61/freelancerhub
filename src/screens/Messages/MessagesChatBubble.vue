<script setup>
const { className, message = "Could you share the latest homepage prototype?", metadata = "Sara Kim · 10:16 AM" } = defineProps(['className', 'message', 'metadata']);
</script>

<template>
  <div :class="className || &quot;content-stretch flex flex-col gap-[6px] items-start relative w-[450px]&quot;" data-node-id="305:2527" data-name="Messages / Chat bubble">
    <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="305:2528">{{ metadata }}</p>
    <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex flex-col items-start overflow-clip px-[14px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="305:2529" data-name="Message bubble">
      <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] w-full" data-node-id="305:2530">{{ message }}</p>
    </div>
  </div>
</template>
