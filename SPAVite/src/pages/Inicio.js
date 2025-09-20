/**
 * Página de Inicio
 * Página principal de la SPA con información de bienvenida
 */
import { globalState } from '../router/state.js';

export class InicioPage {
  constructor() {
    this.element = null;
  }

  /**
   * Renderiza la página de Inicio
   * @returns {HTMLElement} El elemento DOM de la página
   */
  render() {
    // Crear el elemento si no existe
    if (!this.element) {
      this.element = document.createElement('div');
      this.element.className = 'page inicio-page';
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
          <h1>¡Bienvenido a Mi SPA!</h1>
          <p class="subtitle">Una Single Page Application desarrollada con Vite y JavaScript Vanilla</p>
        </header>
        
        <main class="page-content">
          <section class="welcome-section">
            <h2>Características principales</h2>
            <div class="features-grid">
              <div class="feature-card">
                <h3>🚀 Rápido</h3>
                <p>Desarrollado con Vite para una experiencia de desarrollo ultrarrápida</p>
              </div>
              <div class="feature-card">
                <h3>📱 Responsive</h3>
                <p>Diseño adaptable que funciona en todos los dispositivos</p>
              </div>
              <div class="feature-card">
                <h3>⚡ Modular</h3>
                <p>Arquitectura modular con componentes reutilizables</p>
              </div>
            </div>
          </section>
          
          <section class="counter-section">
            <h2>Estado Global - Contador</h2>
            <div class="counter-container">
              <p>Contador actual: <span id="counter-display">0</span></p>
              <div class="counter-controls">
                <button id="increment-btn" class="btn btn-primary">Incrementar</button>
                <button id="decrement-btn" class="btn btn-secondary">Decrementar</button>
                <button id="reset-btn" class="btn btn-danger">Resetear</button>
              </div>
              <p class="counter-info">Este contador se mantiene entre páginas y persiste en localStorage</p>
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
      } else if (e.target.id === 'reset-btn') {
        globalState.resetCounter();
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