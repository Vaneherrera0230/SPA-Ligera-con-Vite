/**
 * Componente Navbar reutilizable
 * Proporciona navegación entre las páginas de la SPA
 */
export class Navbar {
  constructor() {
    this.element = null;
  }

  /**
   * Renderiza el componente Navbar
   * @returns {HTMLElement} El elemento DOM del navbar
   */
  render() {
    // Crear el elemento nav si no existe
    if (!this.element) {
      this.element = document.createElement('nav');
      this.element.className = 'navbar';
      this.element.innerHTML = this.getTemplate();
      this.attachEventListeners();
    }
    
    return this.element;
  }

  /**
   * Template HTML del navbar
   * @returns {string} HTML del navbar
   */
  getTemplate() {
    return `
      <div class="navbar-container">
        <div class="navbar-brand">
          <h2>Mi SPA</h2>
        </div>
        <ul class="navbar-nav">
          <li class="nav-item">
            <a href="#/inicio" class="nav-link" data-route="/inicio">Inicio</a>
          </li>
          <li class="nav-item">
            <a href="#/sobre" class="nav-link" data-route="/sobre">Sobre</a>
          </li>
          <li class="nav-item">
            <a href="#/contacto" class="nav-link" data-route="/contacto">Contacto</a>
          </li>
        </ul>
      </div>
    `;
  }

  /**
   * Adjunta event listeners al navbar
   */
  attachEventListeners() {
    // Agregar clase activa al enlace actual
    this.updateActiveLink();
    
    // Escuchar cambios de hash para actualizar el enlace activo
    window.addEventListener('hashchange', () => {
      this.updateActiveLink();
    });
  }

  /**
   * Actualiza la clase activa del enlace según la ruta actual
   */
  updateActiveLink() {
    if (!this.element) return;
    
    const currentHash = window.location.hash.slice(1) || '/inicio';
    const links = this.element.querySelectorAll('.nav-link');
    
    links.forEach(link => {
      const route = link.getAttribute('data-route');
      if (route === currentHash) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  /**
   * Destruye el componente y limpia los event listeners
   */
  destroy() {
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
    this.element = null;
  }
}