# Toulouse Café Bistró — sitio web (v1)

*Un rincón de Francia en Santiago.* Propuesta de sitio para Toulouse Café Bistró, La Concepción 343, local 105, Providencia.

**Ver el sitio:** https://cahcodrilo.github.io/toulouse-cafe-bistro/

## Qué incluye
- **Inicio:** café y viennoiseries, brunch, platos de bistró, menú del día, postres, el lugar (dirección, horario y cómo llegar).
- **La carta** (`/carta`): carta 2026 completa con precios, por categorías.
- Indicador "Abierto ahora / Cerrado" en hora de Santiago (horario referencial, considera feriados).
- Se instala en el celular como app y funciona sin conexión.

## Editar contenido
- Carta y precios: `src/data/carta.ts`
- Dirección, teléfono, horario y feriados: `src/data/negocio.ts`
- Fotos: `src/assets/fotos/`

## Desarrollo
```bash
npm install
npm run dev      # http://localhost:4321/toulouse-cafe-bistro/
npm test         # pruebas de horario y carta
npm run build    # genera dist/
```
Cada push a `main` publica automáticamente en GitHub Pages (`.github/workflows/deploy.yml`).

Hecho con Astro. Pendiente para producción: dominio propio, confirmar horario y feriados, número de WhatsApp oficial.
