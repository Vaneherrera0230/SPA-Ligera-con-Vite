/**
 * Punto de entrada principal de la SPA
 * Configura el router, componentes y inicializa la aplicación
 */
import './assets/style.css';
import router from './router/router.js';
import { globalState } from './router/state.js';
import { Navbar } from './components/Navbar.js';
import { Footer } from './components/Footer.js';
import { InicioPage } from './pages/Inicio.js';
import { SobrePage } from './pages/Sobre.js';
import { ContactoPage } from './pages/Contacto.js';

/**
 * Clase principal de la aplicación
 */
class App {
  constructor() {
    this.navbar = new Navbar();
    this.footer = new Footer();
    this.currentPage = null;
    
    // Instancias de las páginas
    this.pages = {
      inicio: new InicioPage(),
      sobre: new SobrePage(),
      contacto: new ContactoPage()
    };
    
    this.init();
  }

  /**
   * Inicializa la aplicación
   */
  init() {
    this.setupDOM();
    this.setupRoutes();
    this.setupGlobalListeners();
    
    console.log('🚀 SPA inicializada correctamente');
  }

  /**
   * Configura la estructura DOM básica
   */
  setupDOM() {
    const app = document.querySelector('#app');
    
    // Crear la estructura básica de la aplicación
    app.innerHTML = `
      <div class="app-container">
        <div id="navbar-container"></div>
        <main id="main-content" class="main-content"></main>
        <div id="footer-container"></div>
      </div>
    `;
    
    // Renderizar componentes fijos
    document.getElementById('navbar-container').appendChild(this.navbar.render());
    document.getElementById('footer-container').appendChild(this.footer.render());
  }

  /**
   * Configura las rutas de la aplicación
   */
  setupRoutes() {
    // Registrar rutas
    router.addRoute('/inicio', () => this.renderPage('inicio'));
    router.addRoute('/sobre', () => this.renderPage('sobre'));
    router.addRoute('/contacto', () => this.renderPage('contacto'));
    
    // Manejar ruta por defecto
    if (!window.location.hash) {
      router.navigate('/inicio');
    }
  }

  /**
   * Renderiza una página específica
   * @param {string} pageName - Nombre de la página a renderizar
   */
  renderPage(pageName) {
    const mainContent = document.getElementById('main-content');
    
    // Limpiar contenido anterior
    mainContent.innerHTML = '';
    
    // Destruir página anterior si existe
    if (this.currentPage && this.currentPage.destroy) {
      this.currentPage.destroy();
    }
    
    // Renderizar nueva página
    if (this.pages[pageName]) {
      this.currentPage = this.pages[pageName];
      mainContent.appendChild(this.currentPage.render());
      
      // Actualizar título de la página
      document.title = `Mi SPA - ${this.capitalizeFirst(pageName)}`;
      
      console.log(`📄 Página '${pageName}' cargada`);
    } else {
      console.error(`❌ Página '${pageName}' no encontrada`);
    }
  }

  /**
   * Configura listeners globales
   */
  setupGlobalListeners() {
    // Listener para cambios en el estado global
    globalState.subscribe((state) => {
      console.log('🔄 Estado global actualizado:', state);
    });
    
    // Listener para errores no capturados
    window.addEventListener('error', (e) => {
      console.error('❌ Error no capturado:', e.error);
    });
    
    // Listener para antes de cerrar la página
    window.addEventListener('beforeunload', () => {
      console.log('👋 Cerrando aplicación...');
    });
  }

  /**
   * Capitaliza la primera letra de una cadena
   * @param {string} str - Cadena a capitalizar
   * @returns {string} Cadena capitalizada
   */
  capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  new App();
});

// También inicializar si el DOM ya está listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new App();
  });
} else {
  new App();
}
