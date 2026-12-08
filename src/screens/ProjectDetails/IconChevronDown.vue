<script setup>
const imgIconChevronDown = import.meta.env.BASE_URL + 'assets/6c148e6b-4b71-4f1c-8197-49aa2347741d.svg';
const { className } = defineProps(['className']);
</script>

<template>
  <div :class="className || &quot;relative size-[24px]&quot;" data-node-id="13:20" data-name="Icon/ChevronDown">
    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIconChevronDown" />
  </div>
</template>
