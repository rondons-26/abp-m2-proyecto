# 💼 Wallet Digital - Módulo 2 (Frontend)

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34C26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![jQuery](https://img.shields.io/badge/jQuery-0769AD?style=for-the-badge&logo=jquery&logoColor=white)

**Una solución segura, moderna y responsiva para la gestión de activos financieros digitales**

🚀 **[Despliegue en Vivo (GitHub Pages)](https://rondons-26.github.io/abp-m2-proyecto/)**

🔐 **Credenciales de acceso rápido:** `user@wallet.com` | `1234`

<br>

[Características](#-características-principales) • [Estructura](#-estructura-del-proyecto) • [Instalación](#-instrucciones-de-uso-local) • [Git Workflow](#-flujo-de-git-y-ramas)

</div>

---

## 📋 Descripción

**Wallet Digital** es una aplicación bancaria digital de vanguardia diseñada para simplificar la gestión de tus activos financieros. Con una interfaz intuitiva, sistema de autenticación seguro y un conjunto robusto de funcionalidades, permite a los usuarios realizar operaciones bancarias de manera rápida, segura y dinámica desde cualquier dispositivo.

Este módulo representa el **Frontend del Módulo 2 del curso DESARROLLO DE APLICACIONES FULL STACK JAVASCRIPT TRAINEE** de un proyecto académico desarrollado bajo estándares profesionales de desarrollo web moderno.

---

## 🛠️ Tech Stack

| Tecnología | Descripción | Versión |
|-----------|-------------|---------|
| **HTML5** | Semántica y estructura moderna | ES5+ |
| **CSS3** | Estilos personalizados y responsivos | Personalizado |
| **Bootstrap** | Framework CSS para UI responsiva | v5.3.3+ |
| **JavaScript** | Lógica de negocio y interactividad | ES6 |
| **jQuery** | Manipulación del DOM y eventos | v3.7 |
| **LocalStorage** | Persistencia de datos en cliente | Nativa |

---

## 📁 Estructura del Proyecto

```
abp-m2/
│
├── index.html                 # Página de inicio y punto de entrada
├── README.md                  # Este archivo
│
├── 📂 html/                   # Vistas HTML modulares
│   ├── login.html            # Autenticación de usuario
│   ├── menu.html             # Dashboard principal
│   ├── deposit.html          # Módulo de depósitos
│   ├── sendmoney.html        # Transferencias y envío de dinero
│   └── transactions.html     # Historial y filtrado de transacciones
│
├── 📂 css/                    # Estilos globales y personalizados
│   └── styles.css            # Estilos CSS3 centralizados
│
└── 📂 js/                     # Lógica JavaScript modularizada
    ├── login.js              # Validación y autenticación
    ├── menu.js               # Gestión del dashboard
    ├── deposit.js            # Lógica de depósitos
    ├── sendmoney.js          # Procesamiento de transferencias
    └── transactions.js       # Filtrado y visualización de movimientos
```

---

## ✨ Características Principales

### 🔐 **Sistema de Autenticación Seguro**
- Validación de credenciales con `user@wallet.com` / `1234`
- Interfaz de login intuitiva y responsiva
- Feedback visual de validación en tiempo real

### 💰 **Dashboard Dinámico**
- Navbar responsive con Bootstrap 5
- Visualización en tiempo real del saldo disponible
- Actualización automática tras operaciones financieras
- Botones de navegación contextuales

### 📊 **Persistencia de Datos con LocalStorage**
- Saldo inicial: **$60,000 CLP**
- Transacciones por defecto precargadas:
  - Compra en línea: -$50.00
  - Depósito: +$100.00
  - Transferencia recibida: +$75.00
- Mantención de estado entre sesiones

### 📍 **Agenda de Contactos Interactiva**
- Búsqueda y filtrado en tiempo real mediante jQuery
- Autocompletar dinámico con eventos clave
- Gestión de contactos para envíos de dinero
- Experiencia fluida sin recargas de página

### 📈 **Historial de Transacciones Avanzado**
- Visualización completa del historial de movimientos
- Filtros dinámicos por tipo de transacción:
  - Compras
  - Depósitos
  - Transferencias recibidas
- Búsqueda por descripción en tiempo real
- Detalles de cada operación (monto, fecha, tipo)

### 💳 **Módulo de Depósitos**
- Formulario validado para ingresar dinero
- Cálculo y actualización del saldo
- Confirmación visual de operación exitosa

### 🔄 **Módulo de Transferencias**
- Búsqueda de contactos desde la agenda
- Validación de montos disponibles
- Registro automático en historial de transacciones

---

## 🎨 Características Técnicas Destacadas

| Característica | Implementación |
|---|---|
| **Responsive Design** | Bootstrap 5 + Media Queries CSS3 |
| **Validación de Formularios** | jQuery con expresiones regulares |
| **Manipulación del DOM** | jQuery 3.7 (selectors, eventos, animaciones) |
| **Efectos visuales** | CSS3 Transitions + jQuery animations |
| **Almacenamiento** | LocalStorage API (JSON serialization) |
| **Modulación** | Separación de HTML, CSS y JS por funcionalidad |
| **Accesibilidad** | HTML5 semántico con ARIA labels |
| **Performance** | Carga optimizada de CDN de Bootstrap y jQuery |

---

## 🌿 Flujo de Git y Ramas

Este repositorio sigue **Git Flow** como estándar de control de versiones:

```
main (rama de producción)
  │
  ├── feature/login              # Sistema de autenticación
  ├── feature/depositos          # Módulo de depósitos
  └── feature/transacciones      # Historial y filtrado

develop (rama de integración)
  │
  └── [Ramas de feature mergeadas]
```

### Estándares de Commits
- **feat:** nuevas características
- **fix:** corrección de bugs
- **docs:** cambios en documentación
- **style:** formateo de código
- **refactor:** refactorización de lógica

---

## 🚀 Instrucciones de Uso Local

### Requisitos Previos
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Conexión a Internet (para CDN de Bootstrap y jQuery)

### Instalación Rápida

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/rondons-26/abp-m2-proyecto.git
   cd abp-m2
   ```

2. **Ejecutar la aplicación**
   ```bash
   # Opción 1: Abrir directamente el archivo HTML
   # Haz doble clic en: index.html
   
   # Opción 2: Usar un servidor local (recomendado)
   # Python 3.x
   python -m http.server 8000
   
   # Python 2.x
   python -m SimpleHTTPServer 8000
   
   # Node.js (con http-server)
   npx http-server
   ```

3. **Acceder a la aplicación**
   ```
   http://localhost:8000
   ```

### Credenciales de Prueba
- **Email:** `user@wallet.com`
- **Contraseña:** `1234`

---

## 📋 Flujo de Uso Recomendado

1. **Inicio:** Carga `index.html` en tu navegador
2. **Autenticación:** Ingresa con las credenciales de prueba
3. **Dashboard:** Visualiza tu saldo actual y opciones disponibles
4. **Exploración:**
   - 💳 **Depositar:** Ingresa dinero a tu cuenta
   - 💸 **Enviar Dinero:** Realiza transferencias a contactos
   - 📊 **Transacciones:** Revisa tu historial completo
5. **Salida:** Cierra sesión y tus datos se mantienen gracias a LocalStorage

---

## 📱 Compatibilidad

| Navegador | Soporte |
|-----------|---------|
| Chrome 90+ | ✅ Completo |
| Firefox 88+ | ✅ Completo |
| Safari 14+ | ✅ Completo |
| Edge 90+ | ✅ Completo |
| IE 11 | ⚠️ Parcial |

---

## 👨‍💻 Autor

**Saúl Rondón | Desarrollado como parte del Módulo 2 - Proyecto de Banca Digital**

- Código limpio y modularizado
- Documentación técnica completa
- Estándares de desarrollo profesionales

---

## 📄 Licencia

Este proyecto fue desarrollado con fines académicos y de portafolio profesional, distribuido bajo la licencia **MIT**.

---

<div align="center">

**Made with ❤️ | SR © 2024**

</div>
