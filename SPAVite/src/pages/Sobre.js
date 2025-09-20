/**
 * Página Sobre
 * Información sobre la aplicación y el proyecto
 */
import { globalState } from '../router/state.js';

export class SobrePage {
  constructor() {
    this.element = null;
  }

  /**
   * Renderiza la página Sobre
   * @returns {HTMLElement} El elemento DOM de la página
   */
  render() {
    // Crear el elemento si no existe
    if (!this.element) {
      this.element = document.createElement('div');
      this.element.className = 'page sobre-page';
      this.element.innerHTML = this.getTemplate();
      this.attachEventListeners();
    }
    
    // Actualizar el contador cada vez que se renderiza
    this.updateCounter();
    
    return this.element;
  }

  /**
   * Template HTML de la página
   * @returns {string} HTML de la página
   */
  getTemplate() {
    return `
      <div class="page-container">
        <header class="page-header">
          <h1>Sobre Este Proyecto</h1>
          <p class="subtitle">Conoce más sobre esta Single Page Application</p>
        </header>
        
        <main class="page-content">
          <section class="about-section">
            <div class="about-content">
              <h2>¿Qué es esta SPA?</h2>
              <p>
                Esta es una Single Page Application (SPA) desarrollada como demostración de las capacidades 
                de JavaScript Vanilla junto con Vite como herramienta de construcción. El proyecto implementa 
                una arquitectura modular y escalable sin dependencias externas de frameworks.
              </p>
              
              <h2>Tecnologías Utilizadas</h2>
              <ul class="tech-list">
                <li><strong>Vite:</strong> Herramienta de construcción rápida y moderna</li>
                <li><strong>JavaScript Vanilla:</strong> Sin frameworks, solo JavaScript puro</li>
                <li><strong>CSS3:</strong> Estilos modernos y responsive</li>
                <li><strong>HTML5:</strong> Estructura semántica</li>
                <li><strong>LocalStorage:</strong> Persistencia de datos del lado del cliente</li>
              </ul>
              
              <h2>Características Implementadas</h2>
              <div class="features-list">
                <div class="feature-item">
                  <h3>🔄 Enrutamiento Hash</h3>
                  <p>Sistema de navegación sin recarga de página usando window.location.hash</p>
                </div>
                <div class="feature-item">
                  <h3>🧩 Componentes Modulares</h3>
                  <p>Navbar y Footer reutilizables en todas las páginas</p>
                </div>
                <div class="feature-item">
                  <h3>🗂️ Gestión de Estado</h3>
                  <p>Estado global simple con persistencia en localStorage</p>
                </div>
                <div class="feature-item">
                  <h3>📱 Diseño Responsive</h3>
                  <p>Interfaz adaptable a diferentes tamaños de pantalla</p>
                </div>
              </div>
            </div>
          </section>
          
          <section class="counter-section">
            <h2>Estado Compartido</h2>
            <div class="counter-container">
              <p>El contador actual es: <span id="counter-display">0</span></p>
              <p class="counter-info">
                Este contador demuestra cómo el estado se mantiene entre diferentes páginas 
                y persiste incluso después de recargar el navegador.
              </p>
              <div class="counter-controls">
                <button id="increment-btn" class="btn btn-primary">+1</button>
                <button id="decrement-btn" class="btn btn-secondary">-1</button>
              </div>
            </div>
          </section>
        </main>
      </div>
    `;
  }

  /**
   * Adjunta event listeners a los elementos de la página
   */
  attachEventListeners() {
    // Event listeners para el contador
    this.element.addEventListener('click', (e) => {
      if (e.target.id === 'increment-btn') {
        globalState.incrementCounter();
        this.updateCounter();
      } else if (e.target.id === 'decrement-btn') {
        globalState.decrementCounter();
        this.updateCounter();
      }
    });
  }

  /**
   * Actualiza la visualización del contador
   */
  updateCounter() {
    const counterDisplay = this.element?.querySelector('#counter-display');
    if (counterDisplay) {
      counterDisplay.textContent = globalState.getCounter();
    }
  }

  /**
   * Destruye la página y limpia los event listeners
   */
  destroy() {
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
    this.element = null;
  }
}