<!-- MyInput.ce.vue -->
<template>
  <sl-input
    :value="modelValue"
    :label="label"
    :maxlength="maxlength"
    clearable
    size="large"
    pill
    @sl-input="onInput"
  />
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';
import '@shoelace-style/shoelace/dist/components/input/input.js';

const props = defineProps({
  modelValue: String,
  label: String,
  maxlength: { type: Number, default: 255 },
});

const emit = defineEmits(['update:modelValue']);

function onInput(e) {
  const value = e.target.value ?? ''; // ensure string
  emit('update:modelValue', value);  // emit plain string
}
</script>