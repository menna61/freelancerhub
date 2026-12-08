<script setup>
const imgGlyph2 = import.meta.env.BASE_URL + 'assets/8803f181-2e52-402e-8dd5-3c8b8de1988b.svg';
const { className } = defineProps(['className']);
</script>

<template>
  <div :class="className || &quot;content-stretch flex items-start relative size-[24px]&quot;" data-node-id="51:895" data-name="Icon/Download">
    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="51:896" data-name="Glyph">
      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph2" />
    </div>
  </div>
</template>
