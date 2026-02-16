# Hound Express - React + TypeScript

Sistema de gestión de guías de envío migrado de HTML/CSS/JavaScript vanilla a React + TypeScript.

## 🚀 Características

- ✅ **Registro de guías** con validación de número único
- ✅ **Visualización de guías** en tabla interactiva
- ✅ **Actualización de estado** (Pendiente, En Tránsito, Entregado)
- ✅ **Historial de cambios** de estado con fecha y hora
- ✅ **Panel de estadísticas** en tiempo real
- ✅ **Búsqueda de guías** por número
- ✅ **Diseño responsive** (móvil, tablet, desktop)

## 📋 Requisitos

- Node.js 16+
- npm o yarn

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install
```

## 🎯 Ejecución

```bash
# Modo desarrollo
npm run dev

# El servidor estará disponible en http://localhost:5173/
```

## 🏗️ Estructura del Proyecto

```
hound-express-react/
├── public/
│   └── img/              # Imágenes del proyecto original
├── src/
│   ├── components/       # Componentes React
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Principal.tsx
│   │   ├── RegistroGuias.tsx
│   │   ├── TablaGuias.tsx
│   │   ├── Modal.tsx
│   │   ├── PanelEstado.tsx
│   │   └── BuscarGuias.tsx
│   ├── types/
│   │   └── index.ts      # Definiciones de tipos TypeScript
│   ├── App.tsx           # Componente principal
│   ├── App.css           # Estilos (del proyecto original)
│   ├── main.tsx          # Punto de entrada
│   └── index.css         # Reset CSS
├── index.html
├── package.json
└── README.md
```

## 🎨 Tecnologías Utilizadas

- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **CSS vanilla** - Estilos del proyecto original

## 📝 Funcionalidades Principales

### 1. Registro de Guías

- Formulario con validación en tiempo real
- Prevención de números de guía duplicados
- Fecha automática de registro
- Estado inicial "Pendiente"

### 2. Tabla de Guías

- Visualización de todas las guías registradas
- Botones de acción para cada guía:
  - 🔄 Actualizar estado
  - 📜 Ver historial

### 3. Modal de Actualización

- Cambio de estado de la guía
- Registro automático en historial con fecha/hora

### 4. Panel de Estadísticas

- Total de guías activas
- Guías pendientes
- Guías en tránsito
- Guías entregadas
- Actualización automática en tiempo real

### 5. Búsqueda de Guías

- Búsqueda por número de guía
- Visualización de información completa
- Última actualización de estado

## 🔄 Migración desde el Proyecto Original

Este proyecto es una migración completa del sistema original HTML/CSS/JavaScript a React + TypeScript, manteniendo:

- ✅ **100% de funcionalidades** del proyecto original
- ✅ **Mismos estilos CSS** para mantener la apariencia
- ✅ **Misma estructura visual** y UX
- ✅ **Mejoras**: Tipado con TypeScript, componentes reutilizables, mejor mantenibilidad

## 🎯 Diferencias Clave con el Original

### Ventajas de la versión React:

1. **Componentes Reutilizables**: Código modular y fácil de mantener
2. **TypeScript**: Detección de errores en tiempo de desarrollo
3. **Estado Reactivo**: Actualización automática de la UI
4. **Mejor Organización**: Separación clara de responsabilidades
5. **Escalabilidad**: Fácil agregar nuevas funcionalidades

### Mantenido del Original:

- Todos los estilos CSS
- Todas las funcionalidades
- Diseño responsive
- Experiencia de usuario

## 🚀 Build para Producción

```bash
npm run build

# Los archivos optimizados estarán en la carpeta dist/
```

## 👨‍💻 Autor

Osvaldo Felipe Rodríguez Bautista

## 📄 Licencia

Copyright © 2025 Hound Express. Todos los derechos reservados.
