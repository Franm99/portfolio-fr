---
title: 'App de finanzas del hogar'
summary: 'App móvil que usamos a diario mi pareja y yo para controlar cuentas, efectivo y ahorros. La lógica de negocio vive en PostgreSQL.'
category: side
stack: ['PostgreSQL', 'PL/pgSQL', 'Supabase', 'React', 'TypeScript', 'Tailwind', 'Capacitor']
order: 11
translationKey: finance-app
---


## Qué es

Una app móvil que usamos a diario mi pareja y yo para controlar nuestras cuentas, el efectivo y los ahorros. Está hecha con **React**, **TypeScript** y **Tailwind**, empaquetada para Android con **Capacitor**, sobre un backend compartido en **Supabase/PostgreSQL**.

## La lógica vive en la base de datos

- **Funciones transaccionales** en PL/pgSQL que mantienen los saldos consistentes al editar, combinar o borrar operaciones.
- Operaciones recurrentes.
- Seguridad por filas (**RLS**).
- **Migraciones versionadas** que marcan el progreso de las versiones.
