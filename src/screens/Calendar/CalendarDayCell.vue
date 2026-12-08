<script setup>
const { className, date = "1", event1 = "Client call", event2 = "Client call", showEvent1 = false, showEvent2 = false } = defineProps(['className', 'date', 'event1', 'event2', 'showEvent1', 'showEvent2']);
</script>

<template>
  <div :class="className || &quot;bg-[var(--surface-primary,white)] content-stretch flex flex-col gap-[6px] h-[129.8px] items-start pb-[8px] pt-[9px] px-[8px] relative w-[112px]&quot;" data-node-id="289:569" data-name="Calendar / Day cell">
    <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="289:570" data-name="Day number">
      <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="289:571">{{ date }}</p>
    </div>
    <div v-if="showEvent1" class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-start overflow-clip pl-[7px] pr-[5px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="289:572" data-name="Event 1">
      <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px]" data-node-id="289:573">{{ event1 }}</p>
    </div>
    <div v-if="showEvent2" class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-start overflow-clip pl-[7px] pr-[5px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="289:574" data-name="Event 2">
      <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px]" data-node-id="289:575">{{ event2 }}</p>
    </div>
  </div>
</template>
