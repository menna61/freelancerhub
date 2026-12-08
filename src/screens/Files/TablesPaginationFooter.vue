<script setup>
const imgGlyph = import.meta.env.BASE_URL + 'assets/24c77ff2-0dc8-4ed1-bfe9-9847587b3f89.svg';
const imgIcon = import.meta.env.BASE_URL + 'assets/2a334ac8-b865-4ad0-a8c6-9cd2c0d3ee47.svg';
const { className, pagePosition = "Page 1 of 5", resultRange = "1–5 of 24 clients", showDisabledNext = false, showNext = true } = defineProps(['className', 'pagePosition', 'resultRange', 'showDisabledNext', 'showNext']);
</script>

<template>
  <div :class="className || &quot;bg-[var(--surface-primary,white)] content-stretch flex h-[48px] items-center justify-between px-[20px] relative w-[1121px]&quot;" data-node-id="308:2755" data-name="Tables / Pagination footer">
    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="308:2756">{{ resultRange }}</p>
    <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="308:2757" data-name="Page navigation">
      <div class="bg-[var(--background-disabled,#f1f5f9)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[32px]" data-node-id="308:2758" data-name="Previous page">
        <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I308:2758;18:27" data-name="Icon">
          <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I308:2758;18:27;51:1064" data-name="Glyph">
            <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph" />
          </div>
        </div>
      </div>
      <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-primary,#0f172a)] tracking-[0.1px] whitespace-nowrap" data-node-id="308:2762">{{ pagePosition }}</p>
      <div v-if="showNext" class="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[32px]" data-node-id="308:2763" data-name="Next page">
        <div class="relative shrink-0 size-[16px]" data-node-id="I308:2763;18:15" data-name="Icon">
          <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIcon" />
        </div>
      </div>
      <div v-if="showDisabledNext" class="bg-[var(--background-disabled,#f1f5f9)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[32px]" data-node-id="308:2766" data-name="Next page unavailable">
        <div class="relative shrink-0 size-[16px]" data-node-id="I308:2766;18:27" data-name="Icon">
          <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIcon" />
        </div>
      </div>
    </div>
  </div>
</template>
