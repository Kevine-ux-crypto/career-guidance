<template>
  <section class="auth-page">
    <div class="card auth-card">
      <h1>Create an account</h1>
      <p>Register to start using the career dashboard.</p>

      <form @submit.prevent="handleSubmit">
        <label>
          Name
          <input type="text" v-model="name" placeholder="Your full name" required />
        </label>

        <label>
          Email
          <input type="email" v-model="email" placeholder="you@example.com" required />
        </label>

        <label>
          Password
          <input type="password" v-model="password" placeholder="Create a password" required />
        </label>

        <label>
          Confirm Password
          <input type="password" v-model="confirmPassword" placeholder="Confirm password" required />
        </label>

        <p class="error-message" v-if="error">{{ error }}</p>

        <button type="submit" class="primary-button">Register</button>
      </form>

      <p class="action-text">
        Already have an account?
        <button class="link-button" @click="goToLogin">Login</button>
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')

const handleSubmit = () => {
  error.value = ''
  const nameValue = name.value.trim()
  const emailValue = email.value.trim().toLowerCase()
  const passwordValue = password.value
  const confirmValue = confirmPassword.value

  if (!nameValue || !emailValue || !passwordValue || !confirmValue) {
    error.value = 'All fields are required.'
    return
  }

  if (passwordValue.length < 6) {
    error.value = 'Password must be at least 6 characters.'
    return
  }

  if (passwordValue !== confirmValue) {
    error.value = 'Passwords do not match.'
    return
  }

  let users = []
  try {
    users = JSON.parse(localStorage.getItem('careerUsers') || '[]')
  } catch {
    users = []
  }

  const existingUser = users.find((record) => record.email === emailValue)

  if (existingUser) {
    error.value = 'An account with this email already exists.'
    return
  }

  const newUser = {
    name: nameValue,
    email: emailValue,
    password: passwordValue
  }

  users.push(newUser)
  localStorage.setItem('careerUsers', JSON.stringify(users))
  localStorage.setItem(
    'careerAuthUser',
    JSON.stringify({ name: newUser.name, email: newUser.email })
  )

  router.push('/dashboard')
}

const goToLogin = () => {
  router.push('/login')
}
</script>

<style scoped>
.auth-page {
  min-height: calc(100vh - 220px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 1.5rem;
}

.auth-card {
  width: min(480px, 100%);
  padding: 2.5rem;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 28px 80px rgba(2, 48, 60, 0.14);
  backdrop-filter: blur(16px);
  text-align: left;
}

.auth-card h1 {
  margin-bottom: 1rem;
  color: #102a43;
}

.auth-card p {
  color: #334e68;
  line-height: 1.6;
}

.auth-card form {
  display: grid;
  gap: 1rem;
  margin-top: 1.5rem;
}

.auth-card label {
  display: grid;
  gap: 0.5rem;
  color: #102a43;
  font-weight: 600;
}

.auth-card input {
  width: 100%;
  padding: 0.95rem 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  font-size: 1rem;
  background: #f8fafc;
  transition: border-color 0.2s ease;
}

.auth-card input:focus {
  outline: none;
  border-color: #38bdf8;
}

.primary-button,
.link-button {
  width: 100%;
  padding: 0.95rem 1rem;
  border-radius: 12px;
  border: none;
  font-size: 1rem;
  cursor: pointer;
}

.primary-button {
  background: #0f766e;
  color: white;
  font-weight: 700;
}

.link-button {
  background: transparent;
  color: #0f766e;
  text-decoration: underline;
  padding: 0;
}

.error-message {
  color: #b91c1c;
  font-weight: 600;
}

.action-text {
  margin-top: 1rem;
  color: #475569;
  font-size: 0.95rem;
}
</style>
