# Landing Page - Soluções Digitais Informática

Projeto estático em `HTML + CSS + JavaScript` para captação de leads via formulário e WhatsApp.

## Estrutura de arquivos

```text
landingPage-QueroMeuDocumento/
|-- assets/
|   |-- logo.jpeg
|-- CNAME
|-- .nojekyll
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

## Formulário com Formspree

O formulário já está integrado com o endpoint:

```text
https://formspree.io/f/mykoeoba
```

Configuração atual:

- `method="POST"`
- envio assíncrono com `fetch`
- sem recarregar a página
- feedback visual de envio, sucesso e erro
- compatível com GitHub Pages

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

### 4.1. Configurar o domínio customizado

Este repositório já pode versionar o arquivo `CNAME` com:

```text
queromeudocumento.cacnexus.com
```

No GitHub:

1. Abra `Settings > Pages`.
2. Confirme que o campo `Custom domain` está com `queromeudocumento.cacnexus.com`.
3. Salve e aguarde a emissão/validação do certificado HTTPS.

Importante:

- Se hoje a página `viagem` está abrindo quando você acessa `queromeudocumento.cacnexus.com`, quase sempre isso significa que o domínio ainda está configurado no repositório antigo ou o DNS ainda aponta para a publicação antiga.
- Um mesmo subdomínio do GitHub Pages deve ficar vinculado a apenas um site por vez.
- Remova `queromeudocumento.cacnexus.com` do `Settings > Pages` do projeto `viagem`, se ele estiver cadastrado lá.
- Depois deixe o domínio configurado somente neste repositório.

### 4.2. Configurar DNS

Para subdomínio, crie ou ajuste um registro:

```text
Tipo: CNAME
Host/Nome: queromeudocumento
Destino: <seu-usuario-ou-organizacao>.github.io
```

Exemplo:

```text
queromeudocumento.cacnexus.com -> cacnexus.github.io
```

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
- O formulário envia diretamente pelo Formspree, sem backend.
- O botão de WhatsApp já está ativo com o número `(61) 98118-4389`.
