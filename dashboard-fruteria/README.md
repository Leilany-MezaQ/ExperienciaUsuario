#  Sistema de Control de Inventarios

Proyecto desarrollado en React para la gestión de inventarios con control de stock y fechas de caducidad.

---

## Funcionalidades

### Productos
- Agregar productos mediante formulario
- Editar productos existentes
- Eliminar productos con confirmación
- Validación de stock
- Manejo de fechas de caducidad

### Caducidad
- Productos vigentes
- Productos por caducar (≤ 7 días)
- Productos caducados
- Indicadores visuales

### Dashboard
- Stock total
- Productos vigentes
- Productos por caducar
- Productos caducados
- Entradas y salidas recientes (con nombre del producto)

---

##  Tecnologías utilizadas
- React
- TypeScript
- Ant Design
- Axios
- JSON Server
- Day.js

---

##  Requisitos

- Node.js ≥ 18
- npm o yarn
- Navegador moderno (Chrome, Edge, Firefox)

---

##  Instalación

1. Clonar el repositorio:

```bash
git clone https://tu-repo-aqui.git
cd nombre-del-proyecto


## Instalar dependencias:

npm install
# o
yarn install

Configurar backend con JSON Server:

Crear archivo db.json con la estructura inicial:

{
  "products": [],
  "entries": [],
  "exits": []
}


Iniciar servidor JSON:

json-server --watch db.json --port 3001


Frontend
npm run dev
# o
yarn dev