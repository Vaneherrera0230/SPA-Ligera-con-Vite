/**
 * Sistema de enrutamiento simple usando hash routing
 * Maneja la navegación entre páginas sin recargar la aplicación
 */
class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
    this.init();
  }

  /**
   * Inicializa el router y configura los event listeners
   */
  init() {
    // Escuchar cambios en el hash
    window.addEventListener('hashchange', () => this.handleRouteChange());
    
    // Manejar la carga inicial
    window.addEventListener('load', () => this.handleRouteChange());
  }

  /**
   * Registra una nueva ruta
   * @param {string} path - La ruta (ej: '/inicio')
   * @param {Function} handler - Función que maneja la ruta
   */
  addRoute(path, handler) {
    this.routes[path] = handler;
  }

  /**
   * Maneja los cambios de ruta
   */
  handleRouteChange() {
    // Obtener la ruta actual del hash
    const hash = window.location.hash.slice(1) || '/inicio';
    
    // Buscar el handler para la ruta
    const handler = this.routes[hash];
    
    if (handler) {
      this.currentRoute = hash;
      handler();
    } else {
      // Ruta no encontrada, redirigir a inicio
      this.navigate('/inicio');
    }
  }

  /**
   * Navega a una ruta específica
   * @param {string} path - La ruta a la que navegar
   */
  navigate(path) {
    window.location.hash = path;
  }

  /**
   * Obtiene la ruta actual
   * @returns {string} La ruta actual
   */
  getCurrentRoute() {
    return this.currentRoute;
  }
}

// Exportar una instancia única del router
export default new Router();