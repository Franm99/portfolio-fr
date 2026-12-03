---
title: 'Extracción de datos de facturas y presupuestos con IA'
summary: 'Pipeline en producción que extrae las líneas de producto de documentos de hasta 20 páginas y 150 productos. El procesado bajó de unos 30 a 5 minutos por documento.'
category: work
period: 'ITAM Solutions · 2024 – actualidad'
stack: ['Python', 'Azure Document Intelligence', 'FastAPI', 'Donut', 'Ollama', 'MLOps']
order: 1
featured: true
translationKey: document-extraction
---

> Caso de estudio sin código ni datos de clientes.

## Problema

Los consultores de ITAM Solutions tenían que pasar a mano las líneas de producto de facturas y presupuestos. Hay documentos de hasta 20 páginas y 150 productos, y procesar cada uno llevaba unos 30 minutos.

## Opciones evaluadas

- **LLMs locales** con Ollama. También se valoró Vast.ai.
- **Modelos multimodales de documentos** de Hugging Face. Trabajé sobre todo con Donut. LayoutLM se descartó por su licencia no comercial.
- **Azure Document Intelligence**, un servicio gestionado.

## Decisión

Elegí Azure Document Intelligence para producción.


## Ciclo de feedback

Diseñé un ciclo de feedback MLOps en Azure:

1. Las correcciones de los usuarios llegan a través de la API.
2. Pasan una revisión *human-in-the-loop* antes de entrar en los datos.
3. Se guardan en datasets versionados de entrenamiento y evaluación.
4. Se miden métricas por categoría de documento y se selecciona el modelo mediante *composed models*.

## Resultado

El tiempo de procesado de los consultores bajó de unos **30 a 5 minutos por documento**.
