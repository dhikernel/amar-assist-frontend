# -----------------------------------------------------------------------------
# Estágio de build: compila o SPA com o Vite.
# As variáveis VITE_* são lidas em tempo de build, não em tempo de execução,
# porque o Vite as substitui literalmente no bundle gerado. Por isso a URL da
# API entra como build arg, e não como variável do container.
# -----------------------------------------------------------------------------
FROM node:22-alpine AS build

WORKDIR /app

ARG VITE_API_URL=https://amar-assist.site/api
ENV VITE_API_URL=${VITE_API_URL}

# Copiar apenas os manifestos antes do código aproveita o cache de camadas:
# alterar um componente não refaz a instalação das dependências.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# -----------------------------------------------------------------------------
# Estágio final: serve os arquivos estáticos com o nginx.
# A imagem final não carrega Node nem node_modules — só o dist e o servidor.
# -----------------------------------------------------------------------------
FROM nginx:1.27-alpine

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
