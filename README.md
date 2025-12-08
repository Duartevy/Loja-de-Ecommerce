## *🛒 Mini E-Commerce – Angular + Spring Boot*

Aplicação de e-commerce desenvolvida em Angular 18 com CRUD de produtos, carrinho de compras persistente e layout responsivo.

O backend foi implementado por mim utilizando Spring Boot 3.2.0.

## 🚀 Tecnologias Utilizadas

*Frontend*
- Angular CLI 18.2.21
- TypeScript 5
- Bootstrap 5
- RxJS
- LocalStorage (persistência do carrinho)

*Backend*
- Spring Boot 3.2.0
- Java 17
- Maven

## 📌 Funcionalidades

*✅ CRUD de Produtos*
- Listagem em cards e tabela
- Cadastro, edição e exclusão
- Formulários com validações (Reactive Forms)
- Preço formatado em BRL


*🛒 Carrinho de Compras*
- Adicionar produtos
- Alterar quantidade (+ / –)
- Impede duplicidade (incrementa mesma unidade)
- Total calculado dinamicamente
- Persistência no localStorage
- Remover itens individualmente

*🧭 Navegação*
- Página inicial
- Listagem de produtos
- Formulários de cadastro/edição
- Carrinho com resumo do pedido
- Contador no Header atualizando automaticamente


## ▶️ Como Rodar o Projeto
## 1. Clone o repositório

git clone <https://github.com/Duartevy/Loja-de-Ecommerce.git>

Entre na pasta do projeto:
cd projeto-front-produtos/projeto-front-produtos


## 2. Instale as dependências 
npm install

## 3. Inicie o front end
ng serve ou ng s 

Acesse em:
👉 http://localhost:4200/

## 4. Inicie o backend (Spring Boot)
mvn clean install
mvn spring-boot:run

Backend disponível em:
👉 http://localhost:8080/products


## 📸 Imagens do projeto

### Página Inicial
<img width="1919" height="871" alt="home1" src="https://github.com/user-attachments/assets/60d90e6a-c8f7-45d4-9d4e-82c4684b163b" />
<img width="1911" height="870" alt="home2" src="https://github.com/user-attachments/assets/a5a290e6-8164-4103-94c3-507c925cbc49" />

### Gestão de Produtos
<img width="1902" height="873" alt="cadastro-produto" src="https://github.com/user-attachments/assets/3528c012-2887-479b-b81e-1f0877512e65" />
<img width="1519" height="827" alt="editar-produto" src="https://github.com/user-attachments/assets/bb03f1a5-c630-47a5-8821-ede59ec09243" />

### Carrinho de Compras
<img width="1918" height="872" alt="carrinho" src="https://github.com/user-attachments/assets/6db3d9be-2128-4b5f-be5f-b02284b29e92" />

## 🛠 Estrutura e Funcionalidades
*`src/app/services/`*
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

## 📂 Estrutura Resumida
```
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
```

## 📑 Observações do Projeto

O backend foi criado manualmente dentro do próprio projeto (não foi usada API externa).
Toda lógica de armazenamento e chamadas HTTP ficou isolada em services, seguindo boas práticas de arquitetura.


