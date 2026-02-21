# ⚡ Quick Start - GitHub Upload

## 📋 Pré-requisitos

1. **Git instalado** - [Download Git](https://git-scm.com/downloads)
2. **Conta no GitHub** - [Criar conta](https://github.com/signup)
3. **Terminal/CMD aberto** na pasta do projeto

---

## 🚀 Passos para Subir no GitHub (5 minutos)

### 1️⃣ Criar Repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Clique no **+** (canto superior direito) → **New repository**
3. Preencha:
   - **Nome**: `stephen-curry-tribute` (ou outro nome)
   - **Descrição**: `Modern tribute website to Stephen Curry`
   - **Público** (para GitHub Pages funcionar grátis)
   - **NÃO** marque "Initialize with README" (já temos um)
4. Clique em **Create repository**

### 2️⃣ Comandos no Terminal

Abra o terminal **na pasta do projeto** e execute:

```bash
# Configurar Git (primeira vez apenas)
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"

# Inicializar repositório
git init

# Adicionar todos os arquivos
git add .

# Criar primeiro commit
git commit -m "Initial commit: Stephen Curry Tribute Site"

# Conectar com GitHub (substitua SEU_USUARIO e NOME_REPO)
git remote add origin https://github.com/SEU_USUARIO/NOME_REPO.git

# Enviar para GitHub
git branch -M main
git push -u origin main
```

### 3️⃣ Ativar GitHub Pages

1. No seu repositório do GitHub, vá em **Settings**
2. No menu lateral, clique em **Pages**
3. Em **Source**, selecione:
   - Branch: **main**
   - Folder: **/ (root)**
4. Clique em **Save**
5. Aguarde 2-3 minutos
6. Seu site estará em: `https://SEU_USUARIO.github.io/NOME_REPO/`

---

## 🎯 Exemplo Completo

Se seu usuário GitHub é `joaosilva` e o repositório é `curry-site`:

```bash
# Na pasta do projeto
git init
git add .
git commit -m "Initial commit: Stephen Curry Tribute Site"
git remote add origin https://github.com/joaosilva/curry-site.git
git branch -M main
git push -u origin main
```

➡️ Site ficará em: `https://joaosilva.github.io/curry-site/`

---

## 🔄 Atualizar o Site Depois

Quando fizer alterações:

```bash
git add .
git commit -m "Descrição das mudanças"
git push
```

GitHub Pages atualiza automaticamente em 1-2 minutos.

---

## ❓ Problemas Comuns

### "git: command not found"
**Solução**: Instale o Git → [git-scm.com/downloads](https://git-scm.com/downloads)

### "Permission denied (publickey)"
**Solução**: Use HTTPS ao invés de SSH:
```bash
git remote set-url origin https://github.com/SEU_USUARIO/REPO.git
```

### "Error: Nothing to commit"
**Solução**: Você já fez commit. Pule para `git push`

### Site não aparece no GitHub Pages
**Solução**:
- Aguarde 5-10 minutos
- Verifique se o repositório está **público**
- Confirme que `index.html` está na raiz
- Limpe cache do navegador

---

## 📱 Testar Antes de Subir

1. Abra `index.html` no navegador
2. Teste em dispositivos móveis
3. Verifique se todas as imagens carregam
4. Teste todos os links

---

## 📚 Arquivos Importantes

✅ **Já criados e prontos:**
- ✅ `README.md` - Documentação completa (EN/PT)
- ✅ `.gitignore` - Ignora arquivos desnecessários
- ✅ `LICENSE` - Licença MIT
- ✅ `CONTRIBUTING.md` - Guia para contribuições
- ✅ `DEPLOYMENT.md` - Guia detalhado de deployment

---

## 🌟 Próximos Passos

Depois de subir:

1. ⭐ Adicione uma descrição no repositório GitHub
2. 🏷️ Adicione tópicos: `curry`, `warriors`, `nba`, `basketball`, `tribute`
3. 📸 Adicione uma screenshot no README (opcional)
4. 🔗 Compartilhe o link!

---

## 💡 Dicas Úteis

- **Commits frequentes**: Faça commits pequenos e descritivos
- **Branch protegida**: Configure proteção na branch `main` (Settings → Branches)
- **Issues**: Use Issues do GitHub para planejar melhorias
- **Analytics**: Adicione Google Analytics se quiser ver visitantes

---

## 🎉 Tudo Pronto!

Seu projeto está **100% preparado** para o GitHub!

**Checklist final:**
- ✅ Todos os arquivos essenciais criados
- ✅ .gitignore configurado
- ✅ README completo em 2 idiomas
- ✅ Licença incluída
- ✅ Guias de contribuição e deployment
- ✅ Código otimizado e testado

**Basta seguir os comandos acima e seu site estará no ar! 🚀**

---

**Boa sorte! Chef Curry with the shot! 🏀🔥**
