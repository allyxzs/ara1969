# ara1969 · African Cuisine Explorer

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Pratos da África Ocidental e Oriental, bases e quantidades.**

## O que faz

Explora oito pratos da África Ocidental e Oriental — jollof rice, sopa de egusi, waakye e thiéboudienne até doro wat, nyama choma, pilau e matoke — com região, base, quantidades por porção, tempo de cozimento e pontuação de picância do suave ao scotch bonnet.

## Demo (determinística, offline)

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

![Captura de tela](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1969 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1969 serve        # http://127.0.0.1:19690
./bin/ara1969 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês por padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1969","porta":19690}` |
| `GET /api/demo` | resultado determinístico da demo |
| `POST /api/dish` | cálculo principal, corpo JSON como `exemplo/dish.json` |

Todos os endpoints são JSON local; nada sai da sua máquina.

## Testes

```bash
make check
```

Os testes cobrem os cálculos centrais, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES) e os três READMEs.

## Privacidade

Local-first: escuta só em 127.0.0.1, zero dependências, sem CDN, sem telemetria, sem rede externa.

## Limites honestos

Um mapa inicial respeitoso, não o território: cada região, cidade e família cozinha esses pratos do seu jeito, e nomes e ingredientes variam. As pontuações de picância são guias — pimentas variam, prove no caminho. Técnicas de fermentação e carvão pedem planejamento e ventilação.

## Licença

MIT © 2026 allyxzs. Parte da família ARA (19xx — Comida, Sabor & Origens).
