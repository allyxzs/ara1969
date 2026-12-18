# ara1969 · African Cuisine Explorer

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Platos de África Occidental y Oriental, bases y cantidades.**

## Qué hace

Explora ocho platos de África Occidental y Oriental — jollof rice, sopa de egusi, waakye y thiéboudienne hasta doro wat, nyama choma, pilau y matoke — con región, base, cantidades por porción, tiempo de cocción y puntuación de picante de suave a scotch bonnet.

## Demo (determinista, sin conexión)

```bash
./bin/ara1969 demo
./bin/ara1969 dish exemplo/dish.json
```

```json
{
  "dish": "jollof_rice",
  "region": "west_africa",
  "staple": "long_grain_rice",
  "servings": 4,
  "staple_total_g": 360,
  "protein_total_g": 480,
  "cook_min": 55,
  "heat_score": 6,
  "warnings": [
    "smoke_base"
  ]
}
```

![Captura de pantalla](assets/print.png)

Gráfico generado por la propia herramienta (`./bin/ara1969 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1969 serve        # http://127.0.0.1:19690
./bin/ara1969 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Descripción |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1969","porta":19690}` |
| `GET /api/demo` | resultado determinista de la demo |
| `POST /api/dish` | cálculo principal, cuerpo JSON como `exemplo/dish.json` |

Todos los endpoints son JSON local; nada sale de tu máquina.

## Pruebas

```bash
make check
```

Las pruebas cubren los cálculos centrales, validación, determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES) y los tres README.

## Privacidad

Local-first: escucha solo en 127.0.0.1, cero dependencias, sin CDN, sin telemetría, sin red externa.

## Límites honestos

Un mapa inicial respetuoso, no el territorio: cada región, ciudad y familia cocina estos platos a su manera, y los nombres e ingredientes varían. Las puntuaciones de picante son guías: los chiles varían, prueba sobre la marcha. La fermentación y el carbón piden planificación y ventilación.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (19xx — Comida, Sabor y Orígenes).
