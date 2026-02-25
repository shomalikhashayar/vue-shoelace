import { createApp, defineCustomElement } from 'vue';
import App from './App.ce.vue'
import "./style.css"
import CustomInput from './components/CustomInput.ce.vue';

// Shoelace CSS and base path
import '@shoelace-style/shoelace/dist/themes/light.css';
import { setBasePath } from '@shoelace-style/shoelace/dist/utilities/base-path';
setBasePath('https://cdn.jsdelivr.net/npm/@shoelace-style/shoelace@2.20.1/cdn/');

// Convert Vue component to native web component
const el = defineCustomElement(CustomInput);
customElements.define('custom-input', el);

createApp(App).mount('#app')

