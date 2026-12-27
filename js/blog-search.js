/**
 * BLOG SEARCH ENGINE - PACOZOM
 * Sistema de búsqueda y filtrado de artículos premium
 * © 2025 Pacozom - Todos los derechos reservados
 */

class BlogSearchEngine {
  constructor() {
    this.init();
  }

  /**
   * Inicializa el motor de búsqueda
   */
  init() {
    this.cacheElements();
    this.setupEventListeners();
    this.initializeArticles();
    this.log('✅ Blog Search Engine inicializado correctamente');
  }

  /**
   * Cachea elementos del DOM
   */
  cacheElements() {
    this.searchInput = document.getElementById('blog-search-input');
    this.searchClearBtn = document.getElementById('search-clear-btn');
    this.filterBtns = document.querySelectorAll('.filter-btn');
    this.blogGrid = document.querySelector('.blog-grid');
    this.articles = document.querySelectorAll('.blog-card');
    this.resultsCount = document.getElementById('results-count-num');
    this.statusMsg = document.getElementById('search-status-msg');
    this.resultsInfo = document.querySelector('.search-results-info');

    // Variables de estado
    this.currentFilter = 'todos';
    this.searchTerm = '';
    this.filteredArticles = Array.from(this.articles);
  }

  /**
   * Configura los event listeners
   */
  setupEventListeners() {
    // Búsqueda en tiempo real con debounce
    this.searchInput?.addEventListener(
      'input',
      this.debounce((e) => this.handleSearch(e), 300)
    );

    // Limpiar búsqueda
    this.searchClearBtn?.addEventListener('click', () => this.clearSearch());

    // Filtros por categoría
    this.filterBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => this.handleFilter(e));
    });

    // Permitir buscar con Enter
    this.searchInput?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
      }
    });

    // Permitir limpiar con Escape
    this.searchInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.searchInput.value) {
        this.clearSearch();
      }
    });
  }

  /**
   * Inicializa los atributos de búsqueda en artículos
   */
  initializeArticles() {
    this.articles.forEach((article, index) => {
      const title = article.querySelector('.blog-card-title')?.textContent || '';
      const category = article.querySelector('.blog-category')?.textContent || '';
      const excerpt = article.querySelector('.blog-card-excerpt')?.textContent || '';
      const searchText = `${title} ${category} ${excerpt}`.toLowerCase();

      article.setAttribute('data-search-text', searchText);
      article.setAttribute('data-article-index', index);
    });

    this.updateResultsCount();
  }

  /**
   * Maneja la búsqueda
   */
  handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    this.searchTerm = query;

    if (query.length > 0) {
      this.statusMsg.textContent = `Buscando: "${query}"`;
      this.statusMsg.style.display = 'inline-flex';
    } else {
      this.statusMsg.style.display = 'none';
    }

    this.filterAndDisplayArticles();
  }

  /**
   * Maneja el filtrado por categoría
   */
  handleFilter(e) {
    const filterValue = e.target.getAttribute('data-filter');

    // Actualizar estado de botones
    this.filterBtns.forEach((btn) => {
      btn.classList.remove('filter-btn-active');
      btn.setAttribute('aria-pressed', 'false');
    });

    e.target.classList.add('filter-btn-active');
    e.target.setAttribute('aria-pressed', 'true');

    this.currentFilter = filterValue;
    this.filterAndDisplayArticles();

    // Feedback visual
    this.pulse(e.target);
  }

  /**
   * Filtra y muestra artículos según criterios
   */
  filterAndDisplayArticles() {
    const filtered = Array.from(this.articles).filter((article) => {
      const category = article.getAttribute('data-category');
      const searchText = article.getAttribute('data-search-text') || '';

      // Filtro por categoría
      const conBoton = Array.from(this.filterBtns).map((b) => b.getAttribute('data-filter'));
      const matchesCategory =
        this.currentFilter === 'todos' ||
        (this.currentFilter === 'mas' ? !conBoton.includes(category) : category === this.currentFilter);

      // Búsqueda por término
      const matchesSearch =
        this.searchTerm === '' || searchText.includes(this.searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    // Mostrar/ocultar artículos
    this.articles.forEach((article) => {
      if (filtered.includes(article)) {
        article.classList.remove('hidden');
        article.style.display = '';
      } else {
        article.classList.add('hidden');
        article.style.display = 'none';
      }
    });

    // Mostrar mensaje de "sin resultados"
    this.showEmptyState(filtered.length === 0);
    this.updateResultsCount(filtered.length);
  }

  /**
   * Muestra el estado vacío cuando no hay resultados
   */
  showEmptyState(isEmpty) {
    let emptyElement = this.blogGrid.querySelector('.blog-grid-empty');

    if (isEmpty && !emptyElement) {
      emptyElement = document.createElement('div');
      emptyElement.className = 'blog-grid-empty';
      emptyElement.setAttribute('role', 'status');
      emptyElement.setAttribute('aria-live', 'polite');
      emptyElement.innerHTML = `
        <div class="blog-grid-empty-icon">🔎</div>
        <h3>No encontramos resultados</h3>
        <p>Intenta con otras palabras clave o cambia los filtros de búsqueda.</p>
      `;
      this.blogGrid.appendChild(emptyElement);
    } else if (!isEmpty && emptyElement) {
      emptyElement.remove();
    }
  }

  /**
   * Actualiza el contador de resultados
   */
  updateResultsCount(count) {
    const total = count !== undefined ? count : this.articles.length;
    const visibleArticles = Array.from(this.articles).filter(
      (article) => !article.classList.contains('hidden')
    ).length;

    this.resultsCount.textContent = visibleArticles;

    // Cambiar color según cantidad
    if (visibleArticles === 0) {
      this.resultsCount.style.color = '#E74C3C';
    } else if (visibleArticles < 5) {
      this.resultsCount.style.color = '#CC9F0A';
    } else {
      this.resultsCount.style.color = '#CC9F0A';
    }

    // Animar actualización
    this.resultsCount.style.transform = 'scale(1.2)';
    setTimeout(() => {
      this.resultsCount.style.transition = 'transform 0.3s ease';
      this.resultsCount.style.transform = 'scale(1)';
    }, 10);
  }

  /**
   * Limpia la búsqueda
   */
  clearSearch() {
    this.searchInput.value = '';
    this.searchTerm = '';
    this.statusMsg.style.display = 'none';
    this.filterAndDisplayArticles();
    this.searchInput.focus();
  }

  /**
   * Debounce para evitar múltiples búsquedas
   */
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /**
   * Efecto visual de pulso
   */
  pulse(element) {
    element.style.transform = 'scale(0.95)';
    setTimeout(() => {
      element.style.transform = '';
    }, 150);
  }

  /**
   * Log mejorado
   */
  log(msg) {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      console.log(`[BlogSearch] ${msg}`);
    }
  }
}

/**
 * Inicializa cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', () => {
  new BlogSearchEngine();
});

/**
 * COMPATIBILIDAD FALLBACK
 * Para navegadores sin soporte moderno
 */
if (!window.matchMedia) {
  console.warn('[BlogSearch] MediaQuery no soportado. Fallback activo.');
}
