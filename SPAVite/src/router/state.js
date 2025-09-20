/**
 * Gestión de estado global simple
 * Maneja el estado de la aplicación y la persistencia en localStorage
 */
class GlobalState {
  constructor() {
    this.state = {
      counter: 0,
      theme: 'light'
    };
    
    // Cargar estado desde localStorage al inicializar
    this.loadFromStorage();
    
    // Lista de observadores para notificar cambios
    this.observers = [];
  }

  /**
   * Carga el estado desde localStorage
   */
  loadFromStorage() {
    try {
      const savedState = localStorage.getItem('spa-state');
      if (savedState) {
        const parsedState = JSON.parse(savedState);
        this.state = { ...this.state, ...parsedState };
      }
    } catch (error) {
      console.warn('Error al cargar el estado desde localStorage:', error);
    }
  }

  /**
   * Guarda el estado en localStorage
   */
  saveToStorage() {
    try {
      localStorage.setItem('spa-state', JSON.stringify(this.state));
    } catch (error) {
      console.warn('Error al guardar el estado en localStorage:', error);
    }
  }

  /**
   * Notifica a todos los observadores sobre cambios en el estado
   */
  notifyObservers() {
    this.observers.forEach(observer => {
      if (typeof observer === 'function') {
        observer(this.state);
      }
    });
  }

  /**
   * Suscribe un observador para recibir notificaciones de cambios
   * @param {Function} observer - Función que se ejecutará cuando cambie el estado
   */
  subscribe(observer) {
    this.observers.push(observer);
    
    // Retornar función para desuscribirse
    return () => {
      const index = this.observers.indexOf(observer);
      if (index > -1) {
        this.observers.splice(index, 1);
      }
    };
  }

  /**
   * Actualiza el estado y persiste los cambios
   * @param {Object} newState - Nuevo estado parcial
   */
  updateState(newState) {
    this.state = { ...this.state, ...newState };
    this.saveToStorage();
    this.notifyObservers();
  }

  // Métodos específicos para el contador
  
  /**
   * Obtiene el valor actual del contador
   * @returns {number} Valor del contador
   */
  getCounter() {
    return this.state.counter;
  }

  /**
   * Incrementa el contador en 1
   */
  incrementCounter() {
    this.updateState({ counter: this.state.counter + 1 });
  }

  /**
   * Decrementa el contador en 1
   */
  decrementCounter() {
    this.updateState({ counter: this.state.counter - 1 });
  }

  /**
   * Resetea el contador a 0
   */
  resetCounter() {
    this.updateState({ counter: 0 });
  }

  /**
   * Establece un valor específico para el contador
   * @param {number} value - Nuevo valor del contador
   */
  setCounter(value) {
    if (typeof value === 'number') {
      this.updateState({ counter: value });
    }
  }

  // Métodos específicos para el tema
  
  /**
   * Obtiene el tema actual
   * @returns {string} Tema actual ('light' o 'dark')
   */
  getTheme() {
    return this.state.theme;
  }

  /**
   * Cambia el tema de la aplicación
   * @param {string} theme - Nuevo tema ('light' o 'dark')
   */
  setTheme(theme) {
    if (theme === 'light' || theme === 'dark') {
      this.updateState({ theme });
      
      // Aplicar el tema al documento
      document.documentElement.setAttribute('data-theme', theme);
    }
  }

  /**
   * Alterna entre tema claro y oscuro
   */
  toggleTheme() {
    const newTheme = this.state.theme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  /**
   * Obtiene todo el estado actual
   * @returns {Object} Estado completo
   */
  getState() {
    return { ...this.state };
  }

  /**
   * Resetea todo el estado a los valores por defecto
   */
  resetState() {
    this.state = {
      counter: 0,
      theme: 'light'
    };
    this.saveToStorage();
    this.notifyObservers();
  }
}

// Exportar una instancia única del estado global
export const globalState = new GlobalState();

// Aplicar el tema inicial al cargar
document.documentElement.setAttribute('data-theme', globalState.getTheme());