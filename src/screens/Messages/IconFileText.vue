<script setup>
const imgGlyph = import.meta.env.BASE_URL + 'assets/c5327862-5762-4a3d-9688-4d4c33cc4d53.svg';
const { className } = defineProps(['className']);
</script>

<template>
  <div :class="className || &quot;content-stretch flex items-start relative size-[24px]&quot;" data-node-id="51:879" data-name="Icon/FileText">
    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="51:880" data-name="Glyph">
      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph" />
    </div>
  </div>
</template>
