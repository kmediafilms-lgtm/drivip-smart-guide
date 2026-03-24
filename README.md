# DRIVIP Smart Guide

> **Confirmado antes de salir.**

Web app offline-friendly para turistas de DRIVIP. Quiz de 3 pasos que genera un itinerario personalizado basado en el tipo de grupo, intereses y duración del viaje.

---

## 🚀 Stack

- **HTML5 + CSS3 + Vanilla JS** — sin dependencias, carga instantánea
- **PWA / Service Worker** — funciona sin conexión
- **Google Fonts** — Outfit (display) + Poppins (body)

## 🎨 Branding

| Token | Valor |
|-------|-------|
| Navy | `#0F1624` |
| Purple | `#6B5CE7` |
| Fonts | Outfit · Poppins |
| Slogan | *Confirmado antes de salir.* |

## 📁 Estructura

```
drivip-smart-guide/
├── index.html          # App principal
├── sw.js               # Service Worker (offline)
├── manifest.json       # PWA manifest
├── css/
│   └── main.css        # Estilos completos
├── js/
│   ├── data.js         # Rutas y motor de recomendación
│   ├── quiz.js         # Lógica del quiz (3 pasos)
│   ├── timeline.js     # Render del timeline
│   └── sw-register.js  # Registro del SW
└── assets/
    └── icons/          # Íconos PWA (192 · 512px)
```

## ⚙️ Quiz Flow

```
Paso 1 → ¿Con quién viajan?   (Solo · Pareja · Familia · Grupo)
Paso 2 → ¿Qué experiencias?   (multi-select: Naturaleza, Ciudad, Playa…)
Paso 3 → ¿Cuánto tiempo?      (1 día · 2-3 días · Semana · Más)
         ↓
         Motor de scoring → Top 3 rutas recomendadas
         ↓
         Itinerario personalizado + CTA WhatsApp
```

## 🔧 Setup

```bash
# Clonar
git clone https://github.com/kmediafilms-lgtm/drivip-smart-guide.git
cd drivip-smart-guide

# Servir localmente (cualquier servidor estático)
npx serve .
# o
python3 -m http.server 8080
```

## 📍 Rutas incluidas

| Ruta | Tag | Duración |
|------|-----|----------|
| Panamá City Express | Ciudad | Medio día |
| San Blas Escape | Playa | 1–2 días |
| El Valle de Antón | Naturaleza | Día completo |
| Panamá Gourmet Tour | Gastronomía | Tarde |
| Aventura Darién | Aventura | 3–5 días |

## 📱 PWA

Instálable en móvil y escritorio. Funciona offline gracias al Service Worker con estrategia cache-first.

---

*Desarrollado para DRIVIP · Panamá · 2026*
