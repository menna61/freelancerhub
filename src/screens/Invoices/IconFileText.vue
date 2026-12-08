<script setup>
const imgGlyph2 = import.meta.env.BASE_URL + 'assets/eecb41f8-3406-472a-abc2-b44d6b3c41fb.svg';
const { className } = defineProps(['className']);
</script>

<template>
  <div :class="className || &quot;content-stretch flex items-start relative size-[24px]&quot;" data-node-id="51:879" data-name="Icon/FileText">
    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="51:880" data-name="Glyph">
      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph2" />
    </div>
  </div>
</template>
