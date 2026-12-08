<script setup>
const imgGlyph = import.meta.env.BASE_URL + 'assets/856ba3f1-a7e9-47d5-a1d7-95a63ae00b68.svg';
const { className } = defineProps(['className']);
</script>

<template>
  <div :class="className || &quot;content-stretch flex items-start relative size-[24px]&quot;" data-node-id="51:951" data-name="Icon/MoreHorizontal">
    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="51:952" data-name="Glyph">
      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph" />
    </div>
  </div>
</template>
