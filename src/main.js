import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

// Import views
import Home from './views/Home.vue'
import CareerPath from './views/Career path.vue'
import Quiz from './views/Quiz.vue'
import Subjects from './views/Subjects.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/career-path', component: CareerPath },
  { path: '/quiz', component: Quiz },
  { path: '/subjects', component: Subjects }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')
