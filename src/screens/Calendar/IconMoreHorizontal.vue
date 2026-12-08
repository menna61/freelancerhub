<script setup>
const imgGlyph = import.meta.env.BASE_URL + 'assets/d5a01731-063f-4093-9c4f-798ac0545a5c.svg';
const { className } = defineProps(['className']);
</script>

<template>
  <div :class="className || &quot;content-stretch flex items-start relative size-[24px]&quot;" data-node-id="51:951" data-name="Icon/MoreHorizontal">
    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="51:952" data-name="Glyph">
      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph" />
    </div>
  </div>
</template>
