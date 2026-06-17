<template>
  <div class="login-wrapper">
    <div class="login-card">

      <div class="login-form-section">
        <h1 class="title">Iniciar Sesión</h1>

        <form @submit.prevent="handleLogin" class="form">
          <div class="input-group">
            <input
              v-model="email"
              type="email"
              placeholder="Correo"
              required
            />
          </div>

          <div class="input-group">
            <input
              v-model="password"
              type="password"
              placeholder="Contraseña"
              required
            />
          </div>

          <div v-if="authStore.error" class="error-msg">
            {{ authStore.error }}
          </div>

          <button type="submit" :disabled="authStore.isLoading" class="btn-submit">
            {{ authStore.isLoading ? 'Iniciando...' : 'Iniciar' }}
          </button>
        </form>

        <p class="register-link">
          ¿No tienes una cuenta? <a href="/signup">Register</a>
        </p>
      </div>

      <div class="login-banner-section">
        <h2 class="banner-title">Tu Planta Siempre Bien Cuidada,<br>Sin Complicaciones</h2>
        <p class="banner-subtitle">
          Monitorea su estado, recibe notificaciones y accede a guías sin ser un experto
        </p>
        <div class="banner-icon">
          <div class="icon-circle">
            🌱
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../application/useAuthStore';
import { useRouter } from 'vue-router';

const email = ref('');
const password = ref('');
const authStore = useAuthStore();
const router = useRouter();

const handleLogin = async () => {
  const success = await authStore.login(email.value, password.value);
  if (success) {
    router.push('/dashboard');
  }
};
</script>

<style scoped>
/* Fondo principal */
.login-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  width: 100%;
  background-color: #2b5441;
  padding: 0;
}

/* Tarjeta dividida a pantalla completa */
.login-card {
  display: flex;
  width: 100%;
  min-height: 100vh;
  background-color: #f6f5ef;
}

/* ----- Lado Izquierdo (Formulario) ----- */
.login-form-section {
  flex: 0 0 40%; /* Toma exactamente la mitad (50%) de la pantalla */
  padding: 4rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.title {
  color: #3b5f4d;
  font-size: 2rem;
  margin-bottom: 2.5rem;
  font-weight: bold;
}

.form {
  width: 100%;
  max-width: 320px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: center;
}

.input-group {
  width: 100%;
}

.input-group input {
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1px solid #3b5f4d;
  border-radius: 50px;
  background: transparent;
  color: #333;
  font-size: 1rem;
  outline: none;
}

.input-group input::placeholder {
  color: #555;
}

.btn-submit {
  width: 200px;
  padding: 0.8rem;
  background-color: #6eb972;
  color: #2b5441;
  border: none;
  border-radius: 10px;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 1rem;
}

.btn-submit:hover:not(:disabled) {
  background-color: #5da861;
}

.error-msg {
  color: #d9534f;
  font-size: 0.9rem;
  text-align: center;
}

.register-link {
  margin-top: 2rem;
  font-size: 0.9rem;
  color: #333;
}

.register-link a {
  color: #3b5f4d;
  text-decoration: underline;
}

/* ----- Lado Derecho (Banner) ----- */
.login-banner-section {
  flex: 0 0 60%; /* Toma el otro 50% de la pantalla */
  background-color: #6eb972;
  padding: 4rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center; /* Centramos el contenido para que respire mejor */
  text-align: center; /* Alineamos el texto al centro */
}

.banner-title {
  color: #2b5441;
  font-size: 2.2rem;
  line-height: 1.3;
  margin-bottom: 1rem;
  font-weight: bold;
}

.banner-subtitle {
  color: #2b5441;
  font-size: 1.1rem;
  line-height: 1.5;
  margin-bottom: 3rem;
  opacity: 0.9;
  max-width: 450px; /* Evita que el texto se estire de borde a borde */
}

.banner-icon {
  display: flex;
  justify-content: center;
}

.icon-circle {
  width: 120px;
  height: 120px;
  background-color: #f6f5ef;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  box-shadow: 0 10px 15px rgba(0,0,0,0.1);
}

/* ----- Responsive (Móviles y Tablets) ----- */
@media (max-width: 900px) {
  .login-card {
    flex-direction: column;
  }

  .login-form-section,
  .login-banner-section {
    flex: none; /* Quitamos el 50% */
    width: 100%;
    min-height: 50vh;
  }

  .banner-title {
    font-size: 1.8rem;
  }
}
</style>
