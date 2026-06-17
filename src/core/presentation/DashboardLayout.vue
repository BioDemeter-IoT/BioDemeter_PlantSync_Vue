<template>
  <div class="layout-container">
    <aside class="sidebar">
      <div class="brand">
        <h2>PlantSync</h2>
      </div>
      <nav class="nav-menu">
        <RouterLink to="/dashboard" class="nav-item">Mis Plantas</RouterLink>
        <RouterLink to="/tareas" class="nav-item">Tareas</RouterLink>
        <RouterLink to="/chatbot" class="nav-item">Chatbot</RouterLink>
        <RouterLink to="/perfil" class="nav-item">Mi Perfil</RouterLink>
      </nav>
      <div class="logout-section">
        <button @click="handleLogout" class="btn-logout">Cerrar Sesión</button>
      </div>
    </aside>

    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../modules/auth/application/useAuthStore';

const router = useRouter();
const authStore = useAuthStore();

const handleLogout = () => {
  authStore.logout();
  router.push('/');
};
</script>

<style scoped>
.layout-container {
  display: flex;
  min-height: 100vh;
  width: 100%;
  background-color: #f8fafc;
}

.sidebar {
  width: 250px;
  background-color: #ffffff;
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
}

.brand {
  padding: 2rem 1.5rem;
  color: #166534;
  text-align: center;
}

.nav-menu {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 0 1rem;
  gap: 0.5rem;
}

.nav-item {
  padding: 0.75rem 1rem;
  text-decoration: none;
  color: #475569;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s;
}

.nav-item:hover, .nav-item.router-link-active {
  background-color: #f0fdf4;
  color: #166534;
  font-weight: bold;
}

.logout-section {
  padding: 1.5rem;
  border-top: 1px solid #e2e8f0;
}

.btn-logout {
  width: 100%;
  padding: 0.75rem;
  background-color: #fee2e2;
  color: #dc2626;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-logout:hover {
  background-color: #fecaca;
}

.main-content {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
}
</style>
