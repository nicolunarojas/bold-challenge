# Bold Dashboard
Caso Práctico Frontend Engineer

## 📋 Descripción

Aplicación desarrollada en Angular para la visualización de transacciones.

## 📦 Requisitos

- Node.js 22.20.0
- npm 10.x o superior
- Angular CLI 20.x
  ```bash
  npm i -g @angular/cli@20
  ```

## 🚀 Instalación

1. Clonar el repositorio
2. Instalar dependencias:
   ```bash
   npm ci
   ```
   O alternativamente:
   ```bash
   npm install
   ```

## 💻 Desarrollo

### Servidor de desarrollo

Iniciar el servidor con recarga automática:

```bash
npm start
```

La aplicación estará disponible en: [http://localhost:4200](http://localhost:4200)

### Build de producción

Generar build optimizada:

```bash
npm run build
```

## 📚 Librerías

### Helipopper
Wrapper de Tippy.js utilizado para:
- Tooltip del ícono de info en la card superior
- Popover de los filtros

🔗 [Repo](https://github.com/ngneat/helipopper/tree/master)

### Phosphor Icons
- Íconos usados para la UI.

🔗 [Docs](https://github.com/phosphor-icons/homepage)

## ⚙️ Entornos

- `src/environments/environment.ts` (desarrollo)
- `src/environments/environment.prod.ts` (producción)


## 🏗️ Principios de arquitectura

- **Componentes Standalone**: arquitectura moderna de Angular sin módulos
- **Organización por Dominios**: features separadas por funcionalidad de negocio
- **Componentes Compartidos**: elementos reutilizables en la carpeta `shared`
- **SCSS Modularizado**: variables, mixins y layout global centralizados
- **Servicios Centralizados**: comunicación HTTP en `app/core`

## 🔧 Mejoras pendientes para producción

### 1. Deducción Bold
Al no estar disponible en la API, no es posible calcularla ni mostrarla en la tabla y en el modal de detalle.

### 2. Enrutamiento
Implementar routing para escalar la aplicación con más vistas.

### 3. Paginación
Con un endpoint con los respectivos campos se podría implementar una paginación clásica o scroll infinito en la tabla de ventas.

### 4. Seguridad
- Implementar autenticación y autorización
- Consumo de API segura con tokens (ej. Bearer JWT)
- Manejo de sesión y refresh de tokens
- Protección de rutas

### 5. Tests
- Implementar tests unitarios

---
Desarrollado por: Nico Luna