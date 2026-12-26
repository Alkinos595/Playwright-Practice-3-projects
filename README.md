# Playwright Practice - 3 projects

Proyecto personal de automatización de pruebas E2E con **Playwright** y **TypeScript**, montado con la estructura por capas de un proyecto grande y practicado sobre tres webs de demostración.

> En construcción: la estructura y los tests se añaden misión a misión.

## Las tres webs

| Web                                                     | Para qué                                                                |
| ------------------------------------------------------- | ----------------------------------------------------------------------- |
| [Sauce Demo](https://www.saucedemo.com)                 | Los primeros tests: inicio de sesión, productos y carrito               |
| [Toolshop](https://practicesoftwaretesting.com)         | Flujos completos, fixtures, sesión, red y dos entornos                  |
| [Automation Exercise](https://automationexercise.com)   | El reto final: automatizar un caso desde cero                           |

Las tres son webs públicas de práctica y no pertenecen a este proyecto.

## Estructura

Cada web es un proyecto completo, con sus propias capas. Lo que sirve a las tres vive en `utils/`.

```
src/
  1-Sauce-Demo/
    pages/<pantalla>/       data, page y steps de cada pantalla
    components/             piezas que se repiten en varias pantallas
    fixtures/               entrega los steps ya construidos a los tests
  2-Toolshop/               igual
  3-Automation-Exercise/    igual
  utils/                    tiempos y configuración, comunes a las tres
tests/
  1-Sauce-Demo/<pantalla>/  los tests de cada web
  2-Toolshop/
  3-Automation-Exercise/
  playground/               pruebas sueltas
```

| Capa      | Qué hace                                                   |
| --------- | ---------------------------------------------------------- |
| **data**  | Selectores y textos. Sin lógica                            |
| **page**  | Acciones sueltas. La única capa que toca la página         |
| **steps** | Flujos que combinan acciones                               |
| **test**  | Llama a los steps y comprueba el resultado                 |

## Cómo ejecutarlo

Requiere Node.js 24 o superior.

```bash
npm install
npx playwright install
npx playwright test
```

## Progreso

- [ ] El taller: configuración, estructura y test de ejemplo en verde
- [ ] Sauce Demo: inicio de sesión correcto e incorrecto
- [ ] Toolshop: flujo de punta a punta, fixtures y sesión guardada
- [ ] Toolshop: etiquetas, dos entornos, red e integración continua
- [ ] Automation Exercise: reto final
