/**
 * Página de Contacto
 * Formulario de contacto y información de contacto
 */
import { globalState } from '../router/state.js';

export class ContactoPage {
  constructor() {
    this.element = null;
  }

  /**
   * Renderiza la página de Contacto
   * @returns {HTMLElement} El elemento DOM de la página
   */
  render() {
    // Crear el elemento si no existe
    if (!this.element) {
      this.element = document.createElement('div');
      this.element.className = 'page contacto-page';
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
          <h1>Contacto</h1>
          <p class="subtitle">¿Tienes alguna pregunta? ¡Contáctanos!</p>
        </header>
        
        <main class="page-content">
          <div class="contact-grid">
            <section class="contact-form-section">
              <h2>Envíanos un mensaje</h2>
              <form id="contact-form" class="contact-form">
                <div class="form-group">
                  <label for="name">Nombre completo</label>
                  <input type="text" id="name" name="name" required>
                </div>
                
                <div class="form-group">
                  <label for="email">Correo electrónico</label>
                  <input type="email" id="email" name="email" required>
                </div>
                
                <div class="form-group">
                  <label for="subject">Asunto</label>
                  <select id="subject" name="subject" required>
                    <option value="">Selecciona un asunto</option>
                    <option value="consulta">Consulta general</option>
                    <option value="soporte">Soporte técnico</option>
                    <option value="colaboracion">Colaboración</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
                
                <div class="form-group">
                  <label for="message">Mensaje</label>
                  <textarea id="message" name="message" rows="5" required placeholder="Escribe tu mensaje aquí..."></textarea>
                </div>
                
                <button type="submit" class="btn btn-primary">Enviar mensaje</button>
              </form>
              
              <div id="form-message" class="form-message" style="display: none;"></div>
            </section>
            
            <section class="contact-info-section">
              <h2>Información de contacto</h2>
              <div class="contact-info">
                <div class="contact-item">
                  <h3>📧 Email</h3>
                  <p>contacto@mispa.com</p>
                </div>
                
                <div class="contact-item">
                  <h3>📱 Teléfono</h3>
                  <p>+1 (555) 123-4567</p>
                </div>
                
                <div class="contact-item">
                  <h3>📍 Dirección</h3>
                  <p>123 Calle Principal<br>Ciudad, Estado 12345</p>
                </div>
                
                <div class="contact-item">
                  <h3>🕒 Horario</h3>
                  <p>Lunes a Viernes: 9:00 AM - 6:00 PM<br>Sábados: 10:00 AM - 2:00 PM</p>
                </div>
              </div>
              
              <div class="counter-section">
                <h3>Contador Global</h3>
                <div class="counter-container">
                  <p>Valor actual: <span id="counter-display">0</span></p>
                  <div class="counter-controls">
                    <button id="increment-btn" class="btn btn-sm btn-primary">+</button>
                    <button id="decrement-btn" class="btn btn-sm btn-secondary">-</button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    `;
  }

  /**
   * Adjunta event listeners a los elementos de la página
   */
  attachEventListeners() {
    // Event listener para el formulario
    const form = this.element.querySelector('#contact-form');
    form.addEventListener('submit', (e) => this.handleFormSubmit(e));
    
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
   * Maneja el envío del formulario
   * @param {Event} e - Evento de envío del formulario
   */
  handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message')
    };
    
    // Simular envío del formulario
    this.showMessage('¡Mensaje enviado correctamente! Te contactaremos pronto.', 'success');
    
    // Limpiar el formulario
    e.target.reset();
    
    // Incrementar contador como demostración de interacción
    globalState.incrementCounter();
    this.updateCounter();
    
    console.log('Datos del formulario:', data);
  }

  /**
   * Muestra un mensaje al usuario
   * @param {string} message - El mensaje a mostrar
   * @param {string} type - El tipo de mensaje (success, error, info)
   */
  showMessage(message, type = 'info') {
    const messageElement = this.element.querySelector('#form-message');
    messageElement.textContent = message;
    messageElement.className = `form-message ${type}`;
    messageElement.style.display = 'block';
    
    // Ocultar el mensaje después de 5 segundos
    setTimeout(() => {
      messageElement.style.display = 'none';
    }, 5000);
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