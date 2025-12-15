💸📊 Fintech – Sistema de Gestão Financeira Pessoal

Aplicação web de gestão financeira pessoal, desenvolvida com foco em visualização de dados, planejamento financeiro e controle completo das finanças do usuário.

O sistema é uma aplicação full stack, utilizando Angular no frontend, NestJS no backend e PostgreSQL como banco de dados relacional.

O projeto simula uma fintech moderna, oferecendo dashboard financeiro, autenticação segura, controle de transações, metas, investimentos, notificações e um assistente virtual para dúvidas financeiras.

📌 Visão Geral

A Fintech é uma aplicação web voltada para o gerenciamento financeiro pessoal.

Após realizar login, o usuário tem acesso a um dashboard completo onde pode:

Visualizar o resumo das finanças

Registrar receitas e despesas

Acompanhar investimentos

Definir metas financeiras

Planejar despesas recorrentes

Receber notificações

Interagir com um assistente virtual financeiro

O projeto foi pensado para representar um produto real de mercado, aplicando boas práticas de arquitetura, segurança e organização de código.

🧱 Estrutura do Projeto
fintech/
├── frontend/   → Aplicação Angular
└── backend/    → API desenvolvida com NestJS


A separação entre frontend e backend facilita a manutenção, escalabilidade e evolução independente de cada camada.

🎯 Problema que o projeto resolve

Muitas pessoas não possuem controle claro sobre suas finanças, enfrentando dificuldades para:

Visualizar gastos e ganhos

Planejar despesas futuras

Acompanhar investimentos

Definir e atingir metas financeiras

Este projeto resolve esses problemas ao oferecer:

Centralização das informações financeiras

Dashboard visual e intuitivo

Organização de transações

Planejamento financeiro estruturado

Apoio de um assistente virtual

⚙️ Funcionalidades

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

📊 Dashboard Financeiro

O dashboard fornece uma visão consolidada da situação financeira do usuário, exibindo:

Total de receitas

Total de despesas

Saldo atual

Metas em andamento

Investimentos registrados

Gráficos e visualizações ajudam o usuário a entender melhor seus hábitos financeiros e tomar decisões mais conscientes.

🤖 Assistente Virtual Financeiro

O projeto inclui um assistente virtual financeiro, que auxilia o usuário com:

Dúvidas sobre finanças pessoais

Organização financeira

Entendimento de gastos e metas

Essa funcionalidade simula o uso de inteligência artificial em um ambiente fintech, preparando a aplicação para futuras integrações com IA real.

🗄️ Banco de Dados

O projeto utiliza PostgreSQL como banco de dados relacional.

O banco armazena:

Usuários

Credenciais de autenticação

Transações financeiras

Metas

Investimentos

Planejamentos

Notificações

A persistência é gerenciada utilizando TypeORM, facilitando o mapeamento entre entidades e o banco de dados.

🔐 Autenticação e Segurança

A autenticação é feita via JWT (JSON Web Token), garantindo que:

Apenas usuários autenticados acessem o sistema

Cada usuário visualize apenas seus próprios dados

Rotas sensíveis estejam protegidas

🛠️ Tecnologias Utilizadas
Frontend

Angular 15+

TypeScript

TailwindCSS

Chart.js (visualização de dados)

NgRx (gerenciamento de estado)

Backend

NestJS

Node.js

JWT (autenticação)

TypeORM

Banco de Dados

PostgreSQL

Outras Ferramentas

dotenv

API REST

Separação frontend/backend

🏗️ Arquitetura do Projeto

Frontend Angular responsável pela interface e experiência do usuário

Backend NestJS responsável pelas regras de negócio

Comunicação via API REST

Banco de dados relacional para persistência segura

Camada de autenticação com JWT

Essa arquitetura garante escalabilidade, segurança e fácil manutenção.

🚀 Pré-requisitos

Node.js 16+

npm ou yarn

Angular CLI

NestJS CLI

PostgreSQL

▶️ Instalação e Execução

Clone o repositório

Acesse as pastas frontend e backend

Siga as instruções de instalação específicas em cada uma

Configure as variáveis de ambiente

Inicie o backend

Inicie o frontend

🔑 Variáveis de Ambiente

Configurações do PostgreSQL

JWT_SECRET

PORT

📌 Casos de Uso

Organização financeira pessoal

Controle de gastos mensais

Planejamento financeiro

Acompanhamento de investimentos

Simulação de uma fintech real

Base para sistemas financeiros maiores

🚧 Melhorias Futuras

Envio de lembretes por email quando metas forem atingidas

Alertas automáticos de eventos financeiros

Relatórios financeiros detalhados

Integração com serviços bancários

Assistente virtual com IA real

🧠 O que este projeto pratica

Arquitetura full stack

Angular em aplicações reais

NestJS para APIs robustas

Autenticação com JWT

Visualização de dados financeiros

Planejamento financeiro

Modelagem de banco relacional

🤝 Contribuição

Contribuições são bem-vindas.
Faça um fork, implemente melhorias e abra um Pull Request.

📄 Licença

MIT License
Projeto desenvolvido por Chequinato
