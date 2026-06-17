import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../../modules/auth/presentation/LoginView.vue'
import DashboardLayout from '../presentation/DashboardLayout.vue'
import MisPlantasView from '../../modules/plants/presentation/MisPlantasView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/dashboard',
      component: DashboardLayout,
      // Añadimos meta: { requiresAuth: true } para marcarla como privada
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'mis-plantas',
          component: MisPlantasView
        }
      ]
    }
  ],
})

// GUARDIA DE NAVEGACIÓN (Protección de rutas)
router.beforeEach((to, from, next) => {
  // Comprobamos si el usuario tiene un token guardado en su navegador
  const isAuthenticated = !!localStorage.getItem('token');

  // Si la ruta requiere autenticación y el usuario NO está autenticado
  if (to.meta.requiresAuth && !isAuthenticated) {
    // Lo pateamos de vuelta al login
    next({ name: 'login' });
  }
  // Si el usuario ya está autenticado e intenta ir a la página de login
  else if (to.name === 'login' && isAuthenticated) {
    // Lo redirigimos al dashboard para que no se vuelva a loguear
    next({ name: 'mis-plantas' });
  }
  // En cualquier otro caso, lo dejamos pasar libremente
  else {
    next();
  }
});

export default router
