Fintech – Sistema de Gestão Financeira Pessoal 💸📊

Aplicação web de gestão financeira pessoal, desenvolvida com foco em visualização de dados, planejamento financeiro e controle completo das finanças do usuário. O sistema é dividido em frontend e backend, utilizando Angular no cliente e NestJS no servidor, com persistência de dados em PostgreSQL.

O projeto simula uma fintech moderna, oferecendo dashboard financeiro, autenticação segura, controle de transações, metas, investimentos, notificações e um assistente virtual para dúvidas financeiras.

────────────────────

Visão Geral

A Fintech é uma aplicação web full stack voltada para o gerenciamento financeiro pessoal.

Após realizar login, o usuário tem acesso a um dashboard completo onde pode:

visualizar o resumo das finanças

registrar receitas e despesas

acompanhar investimentos

definir metas financeiras

planejar despesas recorrentes

receber notificações

interagir com um assistente virtual financeiro

O projeto foi pensado para representar um produto real de mercado, aplicando boas práticas de arquitetura e organização de código.

────────────────────

Estrutura do Projeto

O projeto está organizado de forma modular, separando frontend e backend:

fintech/
├── frontend/ → Aplicação Angular
└── backend/ → API desenvolvida com NestJS

Essa separação facilita manutenção, escalabilidade e evolução independente das camadas.

────────────────────

Problema que o projeto resolve

Muitas pessoas não possuem controle claro sobre suas finanças, enfrentando dificuldades para:

visualizar gastos e ganhos

planejar despesas futuras

acompanhar investimentos

definir e atingir metas financeiras

Este projeto resolve esses problemas ao oferecer:

centralização de informações financeiras

visualização clara via dashboard

organização de transações

planejamento financeiro estruturado

apoio de um assistente virtual

────────────────────

Funcionalidades

Autenticação de usuários
Login e criação de senha
Dashboard com visão geral das finanças
Registro de transações financeiras
Classificação de transações como lucro ou despesa
Definição de metas financeiras
Acompanhamento de investimentos
Planejamento de despesas recorrentes
Sistema de notificações
Assistente virtual para dúvidas financeiras

────────────────────

Dashboard Financeiro

O dashboard fornece uma visão consolidada da situação financeira do usuário, exibindo:

total de receitas

total de despesas

saldo atual

metas em andamento

investimentos registrados

Gráficos e visualizações ajudam o usuário a entender melhor seus hábitos financeiros.

────────────────────

Assistente Virtual Financeiro

O projeto inclui um assistente virtual financeiro, que auxilia o usuário com:

dúvidas sobre finanças pessoais

organização financeira

entendimento de gastos e metas

Essa funcionalidade simula o uso de inteligência artificial em um ambiente de fintech, preparando a aplicação para futuras integrações com IA real.

────────────────────

Banco de Dados

O projeto utiliza PostgreSQL como banco de dados relacional.

O banco armazena:

usuários

credenciais de autenticação

transações financeiras

metas

investimentos

planejamentos

notificações

A persistência é gerenciada utilizando TypeORM, facilitando o mapeamento entre entidades e o banco de dados.

────────────────────

Autenticação e Segurança

A autenticação é feita via JWT (JSON Web Token), garantindo que:

apenas usuários autenticados acessem o sistema

cada usuário visualize apenas seus próprios dados

as rotas sensíveis estejam protegidas

────────────────────

Tecnologias Utilizadas

Frontend:
Angular 15+
TailwindCSS
Chart.js para gráficos e visualização de dados
NgRx para gerenciamento de estado

Backend:
NestJS
Node.js
JWT para autenticação
TypeORM

Banco de Dados:
PostgreSQL

Outras ferramentas:
dotenv
Arquitetura REST
Separação frontend/backend

────────────────────

Arquitetura do Projeto

O projeto segue uma arquitetura moderna e bem definida:

Frontend Angular responsável pela interface e experiência do usuário
Backend NestJS responsável pelas regras de negócio
API REST para comunicação entre frontend e backend
Banco de dados relacional para persistência segura
Camada de autenticação com JWT

Essa arquitetura garante escalabilidade, segurança e fácil manutenção.

────────────────────

Pré-requisitos

Node.js 16 ou superior
npm ou yarn
Angular CLI
NestJS CLI
PostgreSQL

────────────────────

Instalação e Execução

Clone o repositório
Acesse as pastas frontend e backend
Siga as instruções de instalação específicas em cada README
Configure as variáveis de ambiente
Inicie o backend
Inicie o frontend

────────────────────

Variáveis de Ambiente

DATABASE_URL ou configurações do PostgreSQL
JWT_SECRET
PORT

────────────────────

Casos de Uso

Organização financeira pessoal
Controle de gastos mensais
Planejamento financeiro
Acompanhamento de investimentos
Simulação de uma fintech real
Base para sistemas financeiros maiores

────────────────────

Melhorias Futuras

Envio de lembretes por email quando metas forem atingidas
Alertas automáticos de eventos financeiros
Relatórios financeiros detalhados
Integração com serviços bancários
Assistente virtual com IA real

────────────────────

O que este projeto pratica

Arquitetura full stack
Angular em aplicações reais
NestJS para APIs robustas
Autenticação com JWT
Visualização de dados financeiros
Planejamento financeiro
Modelagem de banco relacional

────────────────────

Contribuição

Contribuições são bem-vindas. Crie um fork, implemente melhorias e abra um Pull Request.

────────────────────

Licença

MIT License
Projeto desenvolvido por Chequinato
