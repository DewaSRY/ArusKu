<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

const authStore = useAuthStore()
const { userInfo } = storeToRefs(authStore)
const router = useRouter()

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="dashboard-page">
    <div class="dashboard-header">
      <div class="container">
        <div class="header-content">
          <div>
            <h1 class="dashboard-title">Dashboard</h1>
            <p class="dashboard-subtitle">Welcome back, {{ userInfo.username }}!</p>
          </div>
          <button @click="handleLogout" class="btn btn-logout">
            Logout
          </button>
        </div>
      </div>
    </div>

    <div class="dashboard-content">
      <div class="container">
        <div class="welcome-card">
          <h2>🎉 Welcome to ArusKu!</h2>
          <p>Your dashboard is ready. Start by adding your first transaction or creating categories.</p>
          <div class="info-box">
            <p><strong>Your Account:</strong></p>
            <p>Username: {{ userInfo.username }}</p>
            <p>Email: {{ userInfo.email }}</p>
          </div>
          <div class="quick-links">
            <h3>🚀 Quick Links:</h3>
            <div class="link-buttons">
              <NuxtLink to="/demo" class="btn btn-primary">
                View Tailwind + Vuetify Demo
              </NuxtLink>
            </div>
          </div>
          <div class="coming-soon">
            <h3>📊 Coming Soon:</h3>
            <ul>
              <li>Transaction management interface</li>
              <li>Category management</li>
              <li>Financial reports and analytics</li>
              <li>Budget tracking</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard-page {
  min-height: 100vh;
  background: #f7fafc;
}

.dashboard-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem 0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.dashboard-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.dashboard-subtitle {
  opacity: 0.9;
}

.btn {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
}

.btn-logout {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid white;
}

.btn-logout:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.dashboard-content {
  padding: 3rem 0;
}

.welcome-card {
  background: white;
  border-radius: 16px;
  padding: 3rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.welcome-card h2 {
  font-size: 2rem;
  color: #2d3748;
  margin-bottom: 1rem;
}

.welcome-card > p {
  color: #4a5568;
  font-size: 1.125rem;
  margin-bottom: 2rem;
  line-height: 1.7;
}

.info-box {
  background: #edf2f7;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
}

.info-box p {
  margin-bottom: 0.5rem;
  color: #2d3748;
}

.quick-links {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  padding: 2rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  border-left: 4px solid #667eea;
}

.quick-links h3 {
  color: #667eea;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.link-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  display: inline-block;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
}

.coming-soon {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  padding: 2rem;
  border-radius: 12px;
  border-left: 4px solid #667eea;
}

.coming-soon h3 {
  color: #667eea;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.coming-soon ul {
  list-style: none;
  padding-left: 0;
}

.coming-soon li {
  padding: 0.5rem 0;
  color: #4a5568;
  position: relative;
  padding-left: 1.5rem;
}

.coming-soon li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #667eea;
  font-weight: 700;
}

@media (max-width: 768px) {
  .dashboard-title {
    font-size: 1.5rem;
  }

  .welcome-card {
    padding: 2rem;
  }

  .welcome-card h2 {
    font-size: 1.5rem;
  }
}
</style>
