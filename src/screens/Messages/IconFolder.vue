<script setup>
const imgGlyph1 = import.meta.env.BASE_URL + 'assets/75a12120-5fc8-45bf-b21d-857b2a6b0907.svg';
const { className } = defineProps(['className']);
</script>

<template>
  <div :class="className || &quot;content-stretch flex items-start relative size-[24px]&quot;" data-node-id="51:874" data-name="Icon/Folder">
    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="51:875" data-name="Glyph">
      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph1" />
    </div>
  </div>
</template>
