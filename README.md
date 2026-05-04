# Landing Page - Soluções Digitais Informática

Projeto estático em `HTML + CSS + JavaScript` para captação de leads via formulário e WhatsApp.

## Estrutura de arquivos

```text
landingPage-QueroMeuDocumento/
|-- assets/
|   |-- logo.jpeg
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

## Como ativar o formulário com EmailJS

1. Crie uma conta em `https://www.emailjs.com/`.
2. Cadastre o email de destino `queromeudocumento@gmail.com`.
3. Crie um `Email Service`.
4. Crie um `Email Template`.
5. No arquivo `script.js`, preencha:

```js
const emailJsConfig = {
  publicKey: "SUA_PUBLIC_KEY",
  serviceId: "SEU_SERVICE_ID",
  templateId: "SEU_TEMPLATE_ID"
};
```

6. No template do EmailJS, use variáveis como:
   - `{{name}}`
   - `{{email}}`
   - `{{phone}}`
   - `{{message}}`
   - `{{to_email}}`

## Deploy no GitHub Pages

### 1. Inicializar o Git

No terminal, dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "Primeiro commit - Landing Page Soluções Digitais"
```

Se o Git pedir nome e email, configure:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seuemail@exemplo.com"
```

Depois repita o comando de commit.

### 2. Criar o repositório no GitHub

1. Acesse `https://github.com/`.
2. Faça login.
3. Clique em `New repository`.
4. Escolha um nome para o projeto.
5. Clique em `Create repository`.

### 3. Conectar o projeto local ao GitHub

Copie a URL do repositório criado e rode:

```bash
git remote add origin URL_DO_REPOSITORIO
git branch -M main
git push -u origin main
```

Exemplo:

```bash
git remote add origin https://github.com/seu-usuario/solucoes-digitais-informatica.git
git branch -M main
git push -u origin main
```

### 4. Ativar o GitHub Pages

1. Abra o repositório no GitHub.
2. Clique em `Settings`.
3. No menu lateral, clique em `Pages`.
4. Em `Build and deployment`, escolha:
   - `Source`: `Deploy from a branch`
   - `Branch`: `main`
   - `Folder`: `/ (root)`
5. Clique em `Save`.

### 5. Descobrir a URL final

Depois de alguns minutos, o GitHub Pages vai publicar o site.

A URL normalmente fica assim:

```text
https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/
```

Exemplo:

```text
https://carloscosta.github.io/solucoes-digitais-informatica/
```

## Observações

- A logo atual do projeto está em `assets/logo.jpeg`.
- O site funciona como página estática.
- O formulário só envia quando o EmailJS estiver configurado.
- O botão de WhatsApp já está ativo com o número `(61) 98118-4389`.
