# Amar Assist — Sistema de Cobrança (front-end)

Interface do sistema de cobrança da Amar Assist, com as três telas do
enunciado: login, listagem de clientes e cobrança.

Consome a API do repositório
**[amar-assist](https://github.com/dhikernel/amar-assist)**, que precisa estar
em execução.

| | |
|---|---|
| Framework | Vue 3 (`<script setup>`) |
| Build | Vite 8 |
| Estado | Pinia |
| Rotas | Vue Router 4 |
| HTTP | Axios |

## Subindo com Docker

```bash
git clone git@github.com:dhikernel/amar-assist-frontend.git
cd amar-assist-frontend

docker compose up -d --build
```

Disponível em **<http://localhost:5173>**.

Use as credenciais criadas pelo seeder do back-end:

```
admin@amarassist.com.br
Amar@2026
```

## Subindo em modo de desenvolvimento

```bash
npm install
cp .env.example .env
npm run dev
```

O container do Docker e o `npm run dev` usam a mesma porta 5173. Para alternar
entre os dois, derrube o container antes: `docker compose down`.

## Apontando para outra API

A URL da API vem de `VITE_API_URL`, com padrão `https://amar-assist.site/api`.
Se você não configurou o domínio local do back-end, use o endereço direto:

```bash
# desenvolvimento
echo 'VITE_API_URL=http://localhost:8000/api' > .env

# Docker
VITE_API_URL=http://localhost:8000/api docker compose up -d --build
```

O Vite substitui as variáveis `VITE_*` no bundle em tempo de compilação, e não
em tempo de execução. Por isso, no Docker, ela é um argumento de build —
alterá-la exige reconstruir a imagem, não apenas reiniciar o container.

## Estrutura

A organização espelha a do back-end, para que quem conhece um lado encontre as
coisas no outro:

```
src/domain/<modulo>/
├── services/    acesso à API      (equivale ao repository)
├── stores/      estado e ações    (equivale ao controller)
├── views/       telas
└── components/
```

Módulos: `auth`, `cliente`, `cobranca` e `shared`.

Em `shared` ficam o cliente HTTP e os formatadores. O Axios concentra duas
responsabilidades que, de outro modo, se repetiriam em cada tela: anexar o
token às requisições e tratar o 401, encerrando a sessão e devolvendo o
usuário ao login.

## As telas

**Login** — autentica, guarda o token e restaura a sessão ao recarregar a
página. A restauração consulta `GET /me` em vez de confiar na presença do
token: um token expirado no servidor pareceria válido para uma verificação
apenas local.

**Clientes** — consulta por nome, situação e CPF/CNPJ, combináveis. O
documento recebe máscara enquanto é digitado, mas é enviado como está, porque
o back-end normaliza antes de consultar. A tela também ativa e desativa o
cliente, e é aí que a diretiva (a) aparece: ao tentar desativar quem tem
contrato, a API recusa e a mensagem é exibida.

**Cobrança** — as faturas em aberto e em atraso vêm primeiro, como o enunciado
pede. A ordem é definida pelo back-end, e não pelo navegador: ordenar no
cliente reorganizaria apenas a página carregada, e a fatura mais atrasada
poderia estar na página seguinte. Os valores aparecem discriminados em
original, multa, juros e total, o que permite conferir o acréscimo de 1% ao
dia na própria tela.

## Build de produção

```bash
npm run build
```

O resultado vai para `dist/`. É o mesmo build que o Dockerfile executa, em
estágio separado — a imagem final serve os estáticos por nginx e não carrega
Node nem `node_modules`.
