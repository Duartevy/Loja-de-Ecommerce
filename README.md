*🛒 Mini E-Commerce – Angular + Spring Boot*

Aplicação de e-commerce desenvolvida em Angular 18 com CRUD de produtos, carrinho de compras persistente e layout responsivo.
O backend foi implementado por mim utilizando Spring Boot 3.2.0.

*🚀 Tecnologias Utilizadas*

## Frontend
Angular CLI 18.2.21
TypeScript 5
Bootstrap 5
RxJS
LocalStorage (persistência do carrinho)

## Backend
Spring Boot 3.2.0
Java 17
Maven


*📌 Funcionalidades*

## ✅ CRUD de Produtos
Listagem em cards e tabela
Cadastro, edição e exclusão
Formulários com validações (Reactive Forms)
Preço formatado em BRL


## 🛒 Carrinho de Compras
Adicionar produtos
Alterar quantidade (+ / –)
Impede duplicidade (incrementa mesma unidade)
Total calculado dinamicamente
Persistência no localStorage
Remover itens individualmente

## 🧭 Navegação
Página inicial
Listagem de produtos
Formulários de cadastro/edição
Carrinho com resumo do pedido
Contador no Header atualizando automaticamente

## 📂 Estrutura Resumida
src/app/
  components/
    product/
      product-list/
      product-form/
      product-table/
    cart/
    product-card/
    header-component/
  services/
    product.service.ts
    cart.service.ts
  models/
    product.model.ts
    cart-item.model.ts
  app.routes.ts


## ▶️ Como Rodar o Projeto
1. Clone o repositório

git clone <https://github.com/Duartevy/Loja-de-Ecommerce.git>

Entre na pasta do projeto:
cd projeto-front-produtos/projeto-front-produtos


2. Instale as dependências 
npm install

3. Inicie o front end
ng serve ou ng s 

Acesse em:
👉 http://localhost:4200/

4. Inicie o backend (Spring Boot)
mvn clean install
mvn spring-boot:run

Backend disponível em:
👉 http://localhost:8080/products


## 📸 Imagens do projeto

### Página Inicial
![Home 1](docs/images/home1.png)
![Home 2](docs/images/home2.png)

### Gestão de Produtos
![Cadastro de Produto](docs/images/cadastro-produto.png)
![Editar Produto](docs/images/editar-produto.png)

### Carrinho de Compras
![Carrinho](docs/images/carrinho.png) 


## 🛠 Estrutura e Funcionalidades

## 📁 Estrutura de Serviços

### `src/app/services/`
- **`api.service.ts`**: Serviço base para chamadas HTTP à API
- **`product.service.ts`**: Gerencia operações de produtos
- **`notification.service.ts`**: Gerencia notificações do sistema
- **`dialog.service.ts`**: Gerencia diálogos modais
- **`enviroments.service.ts`**: Configurações de ambiente

## 🎯 Componentes

- **ProductForm**: 
  - Validação de formulário
  - Feedback visual para sucesso/erro
  - Reset do formulário após envio

- **ProductUpdate**: 
  - Carrega dados do produto
  - Tratamento de erros (ex: produto não encontrado)
  - Atualização via `ProductService`

- **CartPageComponent**: 
  - Lista itens do carrinho
  - Remove itens individuais
  - Confirmação para limpar carrinho
  - Exibe valor total

- **ProductListComponent**: 
  - Exibe lista de produtos
  - Botão "Add to Cart" integrado com `CartService`
  - Filtragem por categoria

- **CategoryCreate**: 
  - Formulário de criação de categoria
  - Validação e feedback
  - Integração com `CategoryService`

- **Header**: 
  - Navegação principal
  - Badge com contagem de itens do carrinho
  - Atualização em tempo real

- **App**: 
  - Configuração das rotas
  - Layout principal
  - Barra de navegação

## 📑 Observações do Projeto

O backend foi criado manualmente dentro do próprio projeto (não foi usada API externa).
Toda lógica de armazenamento e chamadas HTTP ficou isolada em services, seguindo boas práticas de arquitetura.


