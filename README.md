## 🚀 Instrucciones para correr el proyecto en local

### Requisitos previos

Antes de comenzar, asegúrate de tener instalado:
- [Node.js](https://nodejs.org/) (versión 16 o superior)
- [npm](https://www.npmjs.com/) (viene incluido con Node.js)

### Pasos para instalación

1. **Clona el repositorio**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd tetst-vinneren
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abre tu navegador**
   
   La aplicación estará disponible en: `http://localhost:5173/`

### Comandos disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Crea una versión de producción
- `npm run preview` - Previsualiza la versión de producción
- `npm run lint` - Ejecuta el linter para verificar el código

### Características de la aplicación

- ✅ Consumo de API REST desde [Fake Store API](https://fakestoreapi.com/products)
- ✅ Búsqueda en tiempo real de productos (case-insensitive)
- ✅ Diseño responsivo con Bootstrap 5
- ✅ Desarrollado con React 18 + TypeScript + Vite
- ✅ Estados de carga y manejo de errores

### Solución de problemas

Si encuentras algún error durante la instalación:

1. Asegúrate de tener la versión correcta de Node.js:
   ```bash
   node --version
   ```

2. Limpia la caché de npm e instala nuevamente:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. Si el puerto 5173 está ocupado, Vite automáticamente usará otro puerto disponible.
