import { createApp } from 'vue'
// Fuentes alojadas en el propio proyecto: sin peticiones a servicios externos.
// Libron se declara en tokens.scss a partir de public/fonts/.
import '@fontsource-variable/hanken-grotesk/wght.css'
import '@/styles/tokens.scss'
import '@/styles/base.scss'
import App from '@/App.vue'

createApp(App).mount('#app')
