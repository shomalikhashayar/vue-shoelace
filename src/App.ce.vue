<template>
  <custom-input
    v-model="value"
    @update:modelValue="value = $event.detail ?? $event"
    label="Custom input with shoelace"
  />
  <p>Value is: {{ value }}</p>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
</script>