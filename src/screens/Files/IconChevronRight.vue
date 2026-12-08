<script setup>
const imgIconChevronRight = import.meta.env.BASE_URL + 'assets/ecc8bec8-9645-4c15-93ce-247665a069d7.svg';
const { className } = defineProps(['className']);
</script>

<template>
  <div :class="className || &quot;relative size-[24px]&quot;" data-node-id="13:24" data-name="Icon/ChevronRight">
    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIconChevronRight" />
  </div>
</template>
