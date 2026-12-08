<script setup>
const imgGlyph2 = import.meta.env.BASE_URL + 'assets/e995cf79-3b5d-4710-8a2a-3417db9dfa7d.svg';
const { className } = defineProps(['className']);
</script>

<template>
  <div :class="className || &quot;content-stretch flex items-start relative size-[24px]&quot;" data-node-id="51:895" data-name="Icon/Download">
    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="51:896" data-name="Glyph">
      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph2" />
    </div>
  </div>
</template>
