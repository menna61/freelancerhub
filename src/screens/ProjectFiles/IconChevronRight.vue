<script setup>
const imgIconChevronRight = import.meta.env.BASE_URL + 'assets/e092626c-4ca3-4af1-a3ec-0794f7c181e5.svg';
const { className } = defineProps(['className']);
</script>

<template>
  <div :class="className || &quot;relative size-[24px]&quot;" data-node-id="13:24" data-name="Icon/ChevronRight">
    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIconChevronRight" />
  </div>
</template>
