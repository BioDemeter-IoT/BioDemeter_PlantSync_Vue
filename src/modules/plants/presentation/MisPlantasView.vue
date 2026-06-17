<template>
  <div class="dashboard-header">
    <div>
      <h1 class="page-title">Mis Plantas</h1>
      <p class="page-subtitle">Gestiona tu jardín e inventario botánico</p>
    </div>
    <button class="btn-primary">+ Agregar Planta</button>
  </div>

  <div class="plants-grid">
    <div class="plant-card">
      <div class="card-image-placeholder">
        <span>🪴</span>
      </div>
      <div class="card-content">
        <h3 class="plant-name">Monstera Deliciosa</h3>
        <p class="plant-species">Especie Tropical</p>

        <div class="iot-status online">
          <span class="dot"></span> IoT Conectado
        </div>

        <div class="card-actions">
          <button class="btn-icon">✏️ Editar</button>
          <button class="btn-icon delete">🗑️ Borrar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.page-title {
  font-size: 2rem;
  color: #1f2937;
  margin: 0;
}

.page-subtitle {
  color: #6b7280;
  margin-top: 0.25rem;
}

.btn-primary {
  padding: 0.75rem 1.5rem;
  background-color: #22c55e;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}

.btn-primary:hover {
  background-color: #16a34a;
}

/* Grilla para Desktop */
.plants-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.plant-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
}

.card-image-placeholder {
  height: 160px;
  background-color: #dcfce7;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
}

.card-content {
  padding: 1.5rem;
}

.plant-name {
  margin: 0 0 0.25rem 0;
  color: #111827;
  font-size: 1.25rem;
}

.plant-species {
  margin: 0 0 1rem 0;
  color: #6b7280;
  font-size: 0.875rem;
}

.iot-status {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  margin-bottom: 1.5rem;
}

.iot-status.online {
  background-color: #f0fdf4;
  color: #166534;
}

.iot-status .dot {
  width: 8px;
  height: 8px;
  background-color: #22c55e;
  border-radius: 50%;
}

.card-actions {
  display: flex;
  gap: 0.5rem;
  border-top: 1px solid #f1f5f9;
  padding-top: 1rem;
}

.btn-icon {
  flex: 1;
  padding: 0.5rem;
  background: none;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  cursor: pointer;
  color: #475569;
  transition: all 0.2s;
}

.btn-icon:hover {
  background-color: #f8fafc;
}

.btn-icon.delete:hover {
  background-color: #fef2f2;
  color: #dc2626;
  border-color: #fecaca;
}
</style>
