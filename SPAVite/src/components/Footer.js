/**
 * Componente Footer reutilizable
 * Proporciona información básica en el pie de página
 */
export class Footer {
  constructor() {
    this.element = null;
  }

  /**
   * Renderiza el componente Footer
   * @returns {HTMLElement} El elemento DOM del footer
   */
  render() {
    // Crear el elemento footer si no existe
    if (!this.element) {
      this.element = document.createElement('footer');
      this.element.className = 'footer';
      this.element.innerHTML = this.getTemplate();
    }
    
    return this.element;
  }

  /**
   * Template HTML del footer
   * @returns {string} HTML del footer
   */
  getTemplate() {
    const currentYear = new Date().getFullYear();
    
    return `
      <div class="footer-container">
        <div class="footer-content">
          <p>&copy; ${currentYear} Mi SPA. Desarrollado con Vite y JavaScript Vanilla.</p>
          <div class="footer-links">
            <a href="#/inicio" class="footer-link">Inicio</a>
            <a href="#/sobre" class="footer-link">Sobre</a>
            <a href="#/contacto" class="footer-link">Contacto</a>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Actualiza el contenido del footer si es necesario
   */
  update() {
    if (this.element) {
      this.element.innerHTML = this.getTemplate();
    }
  }

  /**
   * Destruye el componente
   */
  destroy() {
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
    this.element = null;
  }
}