<script setup>
const imgGlyph1 = import.meta.env.BASE_URL + 'assets/c6833381-a36a-4e8b-b06d-3dee6c6ab687.svg';
const { className } = defineProps(['className']);
</script>

<template>
  <div :class="className || &quot;content-stretch flex items-start relative size-[24px]&quot;" data-node-id="51:951" data-name="Icon/MoreHorizontal">
    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="51:952" data-name="Glyph">
      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph1" />
    </div>
  </div>
</template>
