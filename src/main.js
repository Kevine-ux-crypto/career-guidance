import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './theme.css'

// Import views
import Home from './views/Home.vue'
import CareerPath from './views/Career path.vue'
import Quiz from './views/Quiz.vue'
import Subjects from './views/Subjects.vue'
import Login from './views/Login.vue'
import Register from './views/Register.vue'
import Dashboard from './views/Dashboard.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/career-path', component: CareerPath },
  { path: '/quiz', component: Quiz },
  { path: '/subjects', component: Subjects },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/dashboard', component: Dashboard }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const isAuthenticated = () => {
  try {
    return !!localStorage.getItem('careerAuthUser')
  } catch (error) {
    return false
  }
}

router.beforeEach((to, from, next) => {
  if (to.path === '/dashboard' && !isAuthenticated()) {
    return next('/login')
  }

  if ((to.path === '/login' || to.path === '/register') && isAuthenticated()) {
    return next('/dashboard')
  }

  return next()
})

const app = createApp(App)
app.use(router)
app.mount('#app')
