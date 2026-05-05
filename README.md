# EHP-ESG Audit

Aplicación de auditoría ESG para el sector hotelero basada en estándares GRI (Global Reporting Initiative).

## Características

- **Auditoría Interactiva**: Evalúa el cumplimiento de disclosures GRI con interfaz intuitiva
- **Métricas en Tiempo Real**: Visualiza compliance promedio y progreso de auditorías
- **Exportación de Resultados**: Genera reportes JSON con los resultados de evaluación
- **Interfaz Responsive**: Funciona en desktop, tablet y móvil
- **Instalable**: Disponible como PWA (web) y aplicación de escritorio (Electron)

## Tecnologías

- React 18
- CSS personalizado con variables CSS
- PWA (Progressive Web App)
- Electron para aplicación de escritorio

## Instalación y Uso

### Opción 1: Como Aplicación Web (PWA)

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm start

# Construir para producción
npm run build

# Servir como PWA
npm run pwa
```

**Instalación como PWA:**
1. Abre la aplicación en tu navegador (Chrome, Edge, etc.)
2. Haz clic en el botón "Instalar" en la barra de direcciones
3. La aplicación se instalará como una app nativa en tu dispositivo

### Opción 2: Como Aplicación de Escritorio (Electron)

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo con Electron
npm run electron-dev

# Construir aplicación de escritorio
npm run build-electron
```

**Archivos generados:**
- `dist/EHP-ESG Audit-1.0.0.AppImage` (Linux)
- `dist/win-unpacked/` (Windows)
- `dist/mac/` (macOS)

**Instalación:**
- **Linux**: Ejecuta el archivo `.AppImage` directamente
- **Windows**: Ejecuta el instalador `.exe` generado
- **macOS**: Instala el archivo `.dmg`

## Estructura del Proyecto

```
src/
├── App.jsx          # Componente principal de React
├── index.js         # Punto de entrada de React
└── ...

public/
├── index.html       # Plantilla HTML
├── manifest.json    # Configuración PWA
├── sw.js           # Service Worker PWA
└── electron.js     # Proceso principal de Electron

dist/               # Archivos de construcción generados
```

## Funcionalidades de Auditoría

1. **Vista General**: Resumen de disclosures GRI disponibles
2. **Auditoría**: Interfaz interactiva para evaluar cumplimiento
3. **Resultados**: Visualización de métricas y exportación de datos

## Desarrollo

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm start

# Ejecutar pruebas
npm test

# Construir para producción
npm run build
```

## Licencia

Este proyecto está destinado para uso interno de EHP-ESG.
```

Esto generará instaladores para Windows, macOS y Linux.

## Estructura del Proyecto

```
src/
├── App.jsx          # Componente principal con datos GRI y lógica de auditoría
├── index.js         # Punto de entrada React
├── index.css        # Estilos globales
└── main.js          # Punto de entrada Electron

public/
├── index.html       # HTML principal
├── manifest.json    # Configuración PWA
└── sw.js           # Service Worker PWA
```

## Funcionalidades

1. **Vista de Resumen**: Lista de disclosures GRI con métricas de compliance
2. **Vista de Auditoría**: Evaluación detallada de cada disclosure con sliders interactivos
3. **Vista de Resultados**: Tabla resumen con exportación de datos
4. **Navegación Intuitiva**: Sidebar y navegación por pestañas

## Disclosures GRI Incluidos

La aplicación incluye disclosures de:
- Gobernanza (2-9, 2-22, 2-29, 3-1, 3-2, 3-3)
- Cambio Climático (102-1, 102-2, 102-3, 102-4, 102-5, 102-6)
- Energía (103-1, 103-2, 103-3, 103-4, 103-5, 103-6)
- Biodiversidad (101-1, 101-2, 101-3, 101-4, 101-5, 101-6, 101-7, 101-8)

## Contribución

Este proyecto está diseñado para el sector hotelero español y puede ser extendido con más disclosures o sectores específicos.

## Licencia

Propiedad de EHP-ESG
