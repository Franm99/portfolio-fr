---
title: 'API central e infraestructura en Azure'
summary: 'Montamos desde cero el departamento de desarrollo entre dos personas. API central en FastAPI que conecta servicios internos y da servicio a cuatro apps de escritorio.'
category: work
period: 'ITAM Solutions · 2024 – actualidad'
stack: ['Python', 'FastAPI', 'Pydantic', 'Docker', 'Azure Container Apps', 'MySQL', 'GitHub Actions']
order: 2
featured: true
translationKey: api-infrastructure
---

> Caso de estudio sin código ni datos de clientes.

## Contexto

En ITAM Solutions, una consultora de IT Asset Management, no había departamento de desarrollo. Lo montamos desde cero entre dos personas, una compañera y yo: guías de buenas prácticas, estructura de repositorios, entornos de desarrollo y CI/CD con GitHub Actions.

## La API central

Diseñé, construí y desplegué una API central centrada en la seguridad, en **FastAPI** y **Pydantic**, con **Docker** en **Azure Container Apps**.

- Conecta los servicios internos.
- Da servicio a **cuatro aplicaciones de escritorio**.
- Será la base del futuro SaaS de la empresa.


## Infraestructura

Gestiono la mayor parte de los recursos de Azure del departamento: la API, bases de datos MySQL, flujos automáticos de correo y los servicios de [extracción de datos de documentos](../extraccion-datos-documentos/).
