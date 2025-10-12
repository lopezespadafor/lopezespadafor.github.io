# López Espadafor & Asociados Website

## Project Overview
This is a professional static website for López Espadafor & Asociados, a Spanish tax consultancy firm. The website features a modern design with multi-language support (Spanish, English, Chinese, Arabic) and comprehensive information about their tax services.

## Project Architecture
- **Type**: Static HTML/CSS/JavaScript website
- **Frontend**: HTML5, CSS3, Bootstrap, jQuery
- **Languages**: Multi-language support with JSON translation files
- **Images**: Professional photography and architecture backgrounds
- **Server**: Python HTTP server serving static files on port 5000

## Technical Setup
- **Framework**: Vanilla HTML/CSS/JS with Bootstrap for responsive design
- **Dependencies**: jQuery, Bootstrap, various CSS/JS plugins
- **Styling**: SASS/SCSS source files with compiled CSS
- **Assets**: Images, fonts, icons organized in respective directories

## File Structure
```
├── css/                    # Compiled stylesheets
├── sass/                   # SASS source files
├── js/                     # JavaScript files and libraries
├── images/                 # Website images and photography
├── fonts/                  # Icon fonts and typography
├── *.html                  # Website pages (index, services, about, contact, propiedad-industrial, letras-de-cambio, ibex35)
├── *.json                  # Language translation files (es, en, zh, ar)
├── server.py              # Python HTTP server for development
└── replit.md              # This documentation file
```

## Development Environment
- **Server**: Python HTTP server with cache control headers
- **Port**: 5000 (configured for Replit environment)
- **Host**: 0.0.0.0 (allows external access)
- **Workflow**: "Web Server" running `python server.py`

## Deployment Configuration
- **Target**: Autoscale deployment (suitable for static websites)
- **Command**: `python server.py`
- **Environment**: Production-ready with cache control headers

## Features
- Responsive design working on all devices
- Multi-language support with flag-based language selector (Spanish, English, Chinese, Arabic)
- Professional photography and visual design
- Clean navigation between pages
- Contact forms and service information
- SEO-optimized meta tags and social media integration
- **Comprehensive Industrial Property section**: Complete information about OEPM procedures, trademarks, patents, designs, copyright, competition law, costs, and FAQ
- **Specialized consultation forms**: Tailored contact forms for IP-related inquiries
- **Current regulations**: Up-to-date information from Spanish Patent and Trademark Office (OEPM) and CNMC
- **Bill of Exchange (Letra de Cambio) generator**: Professional tool for creating bills of exchange
- **IBEX 35 section**: Real-time stock market data with TradingView widgets showing the IBEX 35 index and all 35 companies

## Recent Changes
- **2025-09-30**: ✅ Fixed mobile navigation menu centering in IBEX 35 and Propiedad Industrial
  - ✅ Added specific mobile navigation styles to both pages to ensure proper centering
  - ✅ Menu now displays centered with full-width dark background in mobile view
  - ✅ All 7 navigation links appear correctly centered: Inicio, Servicios, Sobre Nosotros, Propiedad Industrial, Letra de Cambio, IBEX 35, Contacto
  - ✅ Close button (X) positioned in top-right corner with white circular background
  - ✅ Mobile panel styling matches exactly with other pages (services.html, index.html, etc.)
  - ✅ No content lost - all pages loading correctly with all assets
- **2025-09-30**: ✅ Fixed mobile navigation and improved footer design
  - ✅ Corrected mobile hamburger menu in IBEX 35 and Propiedad Industrial pages - panel now appears centered like other pages
  - ✅ Moved mobile-nav-panel inside `<nav>` element in both pages for proper positioning
  - ✅ Improved IBEX 35 footer design to professional layout matching site standards
  - ✅ Updated footer ID from `#footer` to `#fh5co-footer` for consistency
  - ✅ Enhanced footer structure with proper Bootstrap grid layout (col-md-4, col-md-3 spacing)
  - ✅ All mobile navigation menus now display consistently across all pages
- **2025-09-30**: ✅ Successfully completed fresh Replit environment setup for GitHub import
  - ✅ Verified Python 3.12.11 is installed and operational
  - ✅ Created .gitignore file for Python environment (Python cache files, virtual environments, IDEs, OS files)
  - ✅ Configured "Web Server" workflow on port 5000 with webview output
  - ✅ Server running on 0.0.0.0:5000 with cache control headers for Replit iframe compatibility
  - ✅ Verified all pages load correctly: index, services, about, contact, propiedad-industrial, letras-de-cambio, ibex35
  - ✅ Confirmed all static assets loading properly (CSS, JavaScript, images, fonts)
  - ✅ Multi-language support (Spanish, English, Chinese, Arabic) fully operational
  - ✅ Set up autoscale deployment configuration for production
  - ✅ Website fully operational and ready for use in Replit environment
  - ⚠️ Note: n8n chat widget shows CORS error (external service configuration issue - widget button appears but can't load previous sessions; this requires CORS headers to be configured on the n8n.cloud webhook, which is outside this codebase)
- **2025-09-30**: Mejoras de UX y traducciones
  - Bajado el selector de idiomas en desktop de top: 16px a top: 70px para evitar solape con el menú de navegación
  - Corregidas traducciones de "Propiedad Industrial" en en.json, zh.json y ar.json (estaban en español)
  - Añadida clave de traducción "footer_about_title" en todos los archivos JSON (es, en, zh, ar)
  - Actualizado footer de ibex35.html con información real de contacto del bufete
  - Verificado funcionamiento correcto del selector de idiomas y menú hamburguesa móvil
  - Probadas todas las páginas en desktop sin solapamientos ni problemas de diseño
- **2025-09-30**: Limpieza de JavaScript duplicado en menú móvil
  - Eliminados scripts inline duplicados del menú hamburguesa en about.html, services.html, contact.html y letras-de-cambio.html
  - site.js ahora es el único controlador del menú móvil (función setState centralizada)
  - Corregida estructura HTML de contact.html (widget n8n movido dentro del body)
  - Funcionalidad específica de letras-de-cambio.html preservada completamente (generarLetra, numeroALetras, toggleAval)
  - Menú hamburguesa móvil funcionando sin conflictos de JavaScript
  - Todas las páginas validadas: sin scripts duplicados de navegación móvil
- **2025-09-30**: Estandarización completa de estilos y navegación móvil
  - Centralizados estilos de selector de idioma y menú hamburguesa en `css/custom-global.css`
  - Selector de idioma ahora consistente en todas las páginas (top-left desktop, bottom-center móvil)
  - Menú hamburguesa móvil funcionando correctamente con panel desplegable desde arriba
  - Eliminadas superposiciones entre selector de idioma y menú hamburguesa
  - IBEX 35 actualizada para usar estilos globales, manteniendo solo estilos específicos
  - Todas las páginas ahora cargan `custom-global.css` para consistencia
  - Removido JavaScript duplicado en IBEX 35, ahora usa `site.js` centralizado
  - z-index correctamente configurados para evitar conflictos visuales
- **2025-09-30**: Added new IBEX 35 section (ibex35.html) with real-time stock market data
- **2025-09-30**: Integrated TradingView widgets for live IBEX 35 index and company charts
- **2025-09-30**: Updated all navigation menus across 6 HTML pages to include IBEX 35 and Letra de Cambio links
- **2025-09-30**: Added complete multi-language translations for IBEX 35 content in all 4 languages (Spanish, English, Chinese, Arabic)
- **2025-09-30**: Updated site.js navigation keys to support new menu sections
- **2025-09-30**: Fixed hamburger menu functionality across all pages
- **2025-09-30**: Successfully completed GitHub import and Replit environment setup
- **2025-09-30**: Python 3.12 confirmed installed and operational
- **2025-09-30**: Created .gitignore for Python files
- **2025-09-30**: Configured "Web Server" workflow on port 5000 with webview output
- **2025-09-30**: Verified website loads correctly with all assets (CSS, JS, images, fonts)
- **2025-09-30**: Confirmed multi-language support operational (Spanish, English, Chinese, Arabic)
- **2025-09-30**: Set up autoscale deployment configuration for production
- **2025-09-28**: Initial import and setup in Replit environment
- **2025-09-28**: Configured Python HTTP server with proper cache headers
- **2025-09-28**: Set up workflow and deployment configuration
- **2025-09-28**: Verified all pages load correctly with proper styling
- **2025-09-28**: Added comprehensive "Propiedad Industrial, Intelectual y Ordenación de Mercado" section
- **2025-09-28**: Implemented complete OEPM information, procedures, costs, and FAQ section
- **2025-09-28**: Updated navigation across all pages and implemented multi-language support
- **2025-09-28**: Fixed CSS issues and ensured responsive design compliance

## User Preferences
- Static website approach maintained as per original design
- Professional appearance prioritized
- Multi-language functionality preserved
- Clean, modern aesthetic maintained

## Notes
- External n8n chat widget present but not affecting core functionality
- All static assets load correctly
- Navigation between pages works seamlessly
- Language switching functionality operational