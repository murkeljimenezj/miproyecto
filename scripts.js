// Symbols para identificar diferentes tipos de acciones
const ACCIONES = {
    COTIZAR: Symbol('cotizar'),
    MOSTRAR_FECHA: Symbol('mostrar_fecha'),
    CAMBIAR_TEMA: Symbol('cambiar_tema'),
    VOLVER_ARRIBA: Symbol('volver_arriba'),
    ABRIR_MODAL: Symbol('abrir_modal')
};

// Symbols para claves de localStorage (evita conflictos)
const STORAGE_KEYS = {
    VISITAS: Symbol('visitas3dprint'),
    TEMA: Symbol('tema_preferido'),
    IMPRESIONES: Symbol('impresiones3d')
};

// Symbol para propiedades privadas del objeto
const _estado = Symbol('estado');
const _config = Symbol('configuracion');

// ============================================
// FUNCIÓN PRINCIPAL DE COTIZACIÓN
// ============================================
function cotizarImpresion() {
    console.log(`💰 [${ACCIONES.COTIZAR.description}] Función ejecutada`);
    
    const pesoInput = document.getElementById('peso');
    const precioInput = document.getElementById('precio');
    const resultadoElement = document.getElementById('resultado');
    
    if (!pesoInput || !precioInput || !resultadoElement) {
        console.error("Error: No se encontraron los elementos");
        mostrarAlertaConSymbol("Error técnico. Por favor recarga la página.", 'error');
        return;
    }
    
    const peso = pesoInput.value;
    const precio = precioInput.value;
    
    if (!peso || peso <= 0) {
        resultadoElement.innerHTML = '❌ Ingresa un peso válido (mayor a 0)';
        resultadoElement.style.color = '#f44336';
        return;
    }
    
    if (!precio || precio <= 0) {
        resultadoElement.innerHTML = '❌ Ingresa un precio válido (mayor a 0)';
        resultadoElement.style.color = '#f44336';
        return;
    }
    
    const total = (peso * precio).toFixed(2);
    resultadoElement.innerHTML = `💰 Precio estimado: $${total} USD`;
    resultadoElement.style.color = '#0d47a1';
    resultadoElement.style.fontWeight = 'bold';
    
    // Guardar el cálculo usando Symbol
    const calculoId = Symbol(`calculo_${Date.now()}`);
    console.log(`✅ Cotización [${calculoId.description}]: ${peso}g × $${precio}/g = $${total}`);
}

// ============================================
// FUNCIÓN PARA MOSTRAR FECHA CON SYMBOL
// ============================================
function mostrarFecha() {
    console.log(`📅 [${ACCIONES.MOSTRAR_FECHA.description}] Función ejecutada`);
    
    const fecha = new Date();
    const opciones = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const fechaFormateada = fecha.toLocaleDateString('es-ES', opciones);
    
    // Usar Symbol como identificador único de la alerta
    const alertaId = Symbol(`alerta_fecha_${Date.now()}`);
    alert(`📅 ${fechaFormateada}`);
    console.log(`📅 Fecha mostrada [${alertaId.description}]: ${fechaFormateada}`);
}

// ============================================
// FUNCIÓN PARA CAMBIAR TEMA CON SYMBOL
// ============================================
function cambiarTema() {
    console.log(`🌓 [${ACCIONES.CAMBIAR_TEMA.description}] Función ejecutada`);
    
    document.body.classList.toggle('dark-theme');
    const tema = document.body.classList.contains('dark-theme') ? 'oscuro' : 'claro';
    
    // Guardar preferencia usando Symbol como clave
    const temaKey = STORAGE_KEYS.TEMA;
    localStorage.setItem(temaKey.description, tema);
    
    const temaId = Symbol(`tema_${Date.now()}`);
    alert(`🌓 Tema ${tema} activado`);
    console.log(`🌓 Tema cambiado [${temaId.description}]: ${tema}`);
}

// ============================================
// FUNCIÓN PARA MOSTRAR ALERTA CON SYMBOL
// ============================================
function mostrarAlertaConSymbol(mensaje, tipo) {
    const alertaId = Symbol(`alerta_${Date.now()}`);
    console.log(`🔔 Alerta [${alertaId.description}]: ${mensaje} (${tipo})`);
    
    // Aquí podrías personalizar la alerta visualmente
    if (tipo === 'error') {
        console.error(`❌ ${mensaje}`);
    } else {
        console.log(`ℹ️ ${mensaje}`);
    }
}

// ============================================
// OBJETO CONFIGURACIÓN CON SYMBOLS PRIVADOS
// ============================================
const ConfiguracionApp = (function() {
    // Propiedades privadas usando Symbols
    const _privado = Symbol('propiedades_privadas');
    const _metodoPrivado = Symbol('metodo_privado');
    
    class Configuracion {
        constructor() {
            this[_privado] = {
                version: '1.0.0',
                autor: '3DPrint KIWI',
                fechaCreacion: new Date()
            };
            
            // Propiedades públicas
            this.nombre = '3DPrint App';
            this.temaPorDefecto = 'claro';
        }
        
        // Método público
        obtenerVersion() {
            return this[_privado].version;
        }
        
        // Método privado (simulado)
        [_metodoPrivado]() {
            return 'Este es un método privado';
        }
        
        // Método para mostrar info
        mostrarInfo() {
            console.log(`📱 App: ${this.nombre}`);
            console.log(`📌 Versión: ${this.obtenerVersion()}`);
            console.log(`👤 Autor: ${this[_privado].autor}`);
        }
    }
    
    return new Configuracion();
})();

// ============================================
// INICIALIZACIÓN CON SYMBOLS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const initId = Symbol('inicializacion');
    console.log(`✅ [${initId.description}] DOM cargado - Inicializando...`);
    
    // Mostrar info de configuración
    ConfiguracionApp.mostrarInfo();
    
    // Inicializar galería con zoom
    inicializarGaleria();
    
    // 1. Botón CALCULAR PRECIO
    const btnCalcular = document.getElementById('btnCalcular');
    if (btnCalcular) {
        btnCalcular.addEventListener('click', cotizarImpresion);
        console.log(`✅ Botón CALCULAR → ${ACCIONES.COTIZAR.description}`);
    } else {
        console.error('❌ No se encontró el botón con id="btnCalcular"');
    }
    
    // 2. Botón MOSTRAR FECHA
    const btnFecha = document.getElementById('btnMostrarFecha');
    if (btnFecha) {
        btnFecha.addEventListener('click', mostrarFecha);
        console.log(`✅ Botón FECHA → ${ACCIONES.MOSTRAR_FECHA.description}`);
    } else {
        console.error('❌ No se encontró el botón con id="btnMostrarFecha"');
    }
    
    // 3. Botón CAMBIAR TEMA
    const btnTema = document.getElementById('btnCambiarTema');
    if (btnTema) {
        btnTema.addEventListener('click', cambiarTema);
        console.log(`✅ Botón TEMA → ${ACCIONES.CAMBIAR_TEMA.description}`);
    } else {
        console.error('❌ No se encontró el botón con id="btnCambiarTema"');
    }
    
    // ===== CONTADOR DE VISITAS CON SYMBOL =====
    const visitasKey = STORAGE_KEYS.VISITAS;
    let visitas = localStorage.getItem(visitasKey.description);
    if (!visitas) visitas = 0;
    visitas = parseInt(visitas) + 1;
    localStorage.setItem(visitasKey.description, visitas);
    
    const contadorDiv = document.createElement('div');
    contadorDiv.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #0d47a1;
        color: white;
        padding: 8px 15px;
        border-radius: 20px;
        font-size: 0.9rem;
        z-index: 1000;
        font-family: Arial, sans-serif;
        box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    `;
    contadorDiv.innerHTML = `👁️ Visitas: ${visitas}`;
    document.body.appendChild(contadorDiv);
    
    // Recuperar tema guardado con Symbol
    const temaGuardado = localStorage.getItem(STORAGE_KEYS.TEMA.description);
    if (temaGuardado === 'oscuro') {
        document.body.classList.add('dark-theme');
        console.log('🌓 Tema oscuro restaurado desde preferencia guardada');
    }
    
    // ===== BOTÓN VOLVER ARRIBA =====
    const botonArriba = document.createElement('button');
    botonArriba.textContent = '⬆️';
    botonArriba.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: #ff9800;
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.5rem;
        display: none;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
    `;
    
    botonArriba.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        console.log(`🔝 [${ACCIONES.VOLVER_ARRIBA.description}] Botón presionado`);
    });
    
    document.body.appendChild(botonArriba);
    
    window.addEventListener('scroll', () => {
        botonArriba.style.display = window.scrollY > 300 ? 'block' : 'none';
    });
    
    // ===== EFECTO DE CARGA EN TARJETAS =====
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    console.log(`🚀 [${initId.description}] Página lista - Todos los eventos asignados`);
});

// ============================================
// MODAL CON SYMBOLS 
// ============================================
const MODAL_ESTADOS = {
    ABIERTO: Symbol('abierto'),
    CERRADO: Symbol('cerrado'),
    CARGANDO: Symbol('cargando')
};

let estadoModal = MODAL_ESTADOS.CERRADO;

function abrirModal(imagenSrc) {
    const modalId = Symbol(`modal_${Date.now()}`);
    console.log(`🖼️ [${modalId.description}] Abriendo modal...`);
    
    estadoModal = MODAL_ESTADOS.CARGANDO;
    
    let modal = document.getElementById('imageModal');
    
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'imageModal';
        modal.className = 'modal';
        
        const closeBtn = document.createElement('span');
        closeBtn.className = 'modal-close';
        closeBtn.innerHTML = '&times;';
        
        closeBtn.addEventListener('click', cerrarModal);
        
        const img = document.createElement('img');
        img.className = 'modal-content';
        img.id = 'modalImg';
        
        modal.appendChild(closeBtn);
        modal.appendChild(img);
        document.body.appendChild(modal);
        
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                cerrarModal();
            }
        });
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                cerrarModal();
            }
        });
    }
    
    const modalImg = document.getElementById('modalImg');
    modalImg.src = imagenSrc;
    modal.style.display = 'block';
    estadoModal = MODAL_ESTADOS.ABIERTO;
    
    console.log(`✅ [${modalId.description}] Modal abierto - Estado: ${estadoModal.description}`);
}

function cerrarModal() {
    const modalId = Symbol('modal_cerrar');
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.style.display = 'none';
        estadoModal = MODAL_ESTADOS.CERRADO;
        console.log(`🔒 [${modalId.description}] Modal cerrado - Estado: ${estadoModal.description}`);
    }
}

// ============================================
// INICIALIZAR GALERÍA CON SYMBOLS
// ============================================
function inicializarGaleria() {
    const galeriaId = Symbol('galeria_inicio');
    console.log(`📸 [${galeriaId.description}] Inicializando galería...`);
    
    const imagenesGaleria = document.querySelectorAll('#galeria .galeria-item img');
    const imagenesIds = [];
    
    imagenesGaleria.forEach((img, index) => {
        // Crear un Symbol único para cada imagen
        const imgId = Symbol(`imagen_galeria_${index + 1}`);
        imagenesIds.push(imgId);
        
        img.style.cursor = 'pointer';
        img.style.transition = 'transform 0.3s ease';
        
        img.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.05)';
        });
        
        img.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)';
        });
        
        img.addEventListener('click', () => {
            console.log(`🖱️ Imagen [${imgId.description}] clickeada`);
            abrirModal(img.src);
        });
        
        console.log(`✅ Imagen ${index + 1} [${imgId.description}] configurada para zoom`);
    });
    
    console.log(`📸 [${galeriaId.description}] Galería inicializada con ${imagenesGaleria.length} imágenes`);
    
    // Retornar los Symbols por si se necesitan después
    return imagenesIds;
}

// ===== VALIDACIÓN DEL VIDEO =====
document.addEventListener('DOMContentLoaded', function() {
    const video = document.querySelector('.video-impresion');
    
    if (video) {
        // Verificar si el video se puede reproducir
        video.addEventListener('loadeddata', function() {
            console.log('✅ Video cargado correctamente');
            console.log('📹 Duración:', video.duration, 'segundos');
            console.log('🎬 Formato:', video.currentSrc);
        });
        
        // Si hay error al cargar el video
        video.addEventListener('error', function(e) {
            console.error('❌ Error al cargar el video');
            console.log('💡 Verifica que el archivo exista en: videos/impresion-3d.webm');
        });
        
        console.log('🎥 Video configurado correctamente');
    } else {
        console.log('ℹ️ No se encontró la sección de video');
    }
});