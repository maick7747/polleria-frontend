# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personal del restaurante Fratelli's (Huancayo, Perú): el dueño (cocinero + Dueño/Admin), un ayudante que cubre mozo/cajero, y un repartidor ocasional. Audiencia secundaria confirmada: el docente y jurados que evalúan el sistema en demos universitarias.

## Product Purpose

Sistema web de gestión integral para un restaurante pequeño: venta en mesa por rondas, mostrador/para llevar, KDS de cocina, delivery propio (WhatsApp) y externo (Rappi/LlamaFood), compras, gastos, merma, devoluciones, fichas técnicas, cuadre de caja, activos, inventario y reportes. Éxito = operación diaria fluida 11:00–22:00 con personal de 2 personas y capacitación mínima.

## Positioning

Un solo sistema que unifica todos los canales de venta con un modelo de cuenta universal para caja y descuento automático de stock por ficha técnica — dimensionado para un restaurante de personal mínimo, no para una franquicia.

## Operating Context

Restaurante físico en El Tambo, Huancayo: 10 mesas + mostrador + delivery. Cultura de turno: la caja se abre por día y se cierra al final (corte medianoche Lima). Infraestructura free-tier (Vercel/Render/Supabase) con cold starts ocasionales. UI en español.

## Capabilities and Constraints

Angular 22 (SPA) + Express 5 + PostgreSQL (Supabase). RBAC multi-rol con permisos granulares. Login real por alias (usuario o correo). Producción desplegada y en uso real. Ningún cambio funcional está en el alcance del trabajo visual.

## Brand Commitments

- Marca: **Fratelli's Restaurante**.
- Color de marca: rojo **#E8262C** (tile del logo "F" blanco sobre rojo).
- Tipografía: **Poppins** (display) / **Inter** (cuerpo).
- Mundo visual del app: tokens v3 (fondo #F4F4F6, tarjetas blancas, paneles oscuros #15151A, guía `GUIA_ESTILO.md`).

## Evidence on Hand

App en producción (Vercel/Render), datos reales en Supabase, maquetas de referencia en `prueba/rediseno_v3/` (39 pantallas) y guía de estilo aplicada.

## Product Principles

1. **Velocidad de lectura primero** — el personal opera en medio del servicio.
2. **Un sistema, todos los canales** — modelo de cuenta universal.
3. **Confianza con el dinero** — el cuadre de caja es sagrado.
4. **Ergonomía de plantilla mínima** — personas multi-rol, cero ceremonia.
