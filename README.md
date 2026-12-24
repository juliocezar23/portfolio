# Júlio Cézar · portfólio

Site pessoal de Júlio Cézar, desenvolvedor web full stack em Rio Branco, AC: https://juliocezardev.com.br

HTML, CSS e JavaScript puros, sem framework. O site fica em `site/`.

## Rodar com Docker

O container usa nginx sem root, com sistema de arquivos só leitura, e entra na rede `proxy` (que já precisa existir), onde o proxy reverso encaminha o domínio para `portfolio-julio:8080`.

```
docker compose up -d --build
```

Para remover: `docker compose down --rmi local`.
