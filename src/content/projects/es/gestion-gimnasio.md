---
title: 'App de escritorio para gestionar un gimnasio'
summary: 'Hecha para el propietario de un gimnasio sin perfil técnico, de los requisitos a la entrega en menos de dos meses. En producción en dos gimnasios.'
category: side
period: '2026'
stack: ['Python', 'PyQt5', 'SQLite', 'pytest', 'PyInstaller', 'Inno Setup']
order: 10
featured: true
translationKey: gym-app
---

## Problema

El propietario de un gimnasio local, sin perfil técnico, llevaba socios y pagos en hojas de cálculo que se habían vuelto inconsistentes con los meses.

## Qué hice

Una app de escritorio en **Python**, **PyQt5** y **SQLite**, desde los requisitos hasta la entrega en menos de dos meses. Gestiona:

- Socios y su estado mensual.
- Pagos y liquidación de deudas.
- Generación de facturas.

## Despliegue

- Instaladores separados para **Windows 11 y Windows 7**, con PyInstaller, Inno Setup y firma de código.
- Probados en máquinas virtuales con VirtualBox antes de instalarlos.

## Datos y tests

- Migré meses de hojas de cálculo inconsistentes con scripts de consolidación.
- Más de **70 tests automatizados** con pytest cubren la facturación, las renovaciones mensuales y la importación de datos.

## Resultado

Está en producción en **dos gimnasios**.

