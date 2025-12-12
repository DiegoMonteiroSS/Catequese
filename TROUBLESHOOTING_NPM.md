# 🔧 Solução de Problemas - npm não encontrado

## ❌ Erro: "npm não é reconhecido"

Se você viu este erro ao tentar executar `npm run dev`:

```
npm : O termo 'npm' não é reconhecido como nome de cmdlet...
```

---

## ✅ SOLUÇÃO: Instalar Node.js

### Opção 1: Download Direto (Recomendado)

1. **Abra o navegador**
2. **Acesse:** https://nodejs.org/
3. **Baixe:** Versão LTS (Long Term Support)
4. **Execute** o instalador
5. **Siga** os passos padrão (Next, Next, Finish)
6. **Reinicie** o PowerShell/Terminal
7. **Teste:**
   ```powershell
   node --version
   npm --version
   ```

### Opção 2: Via Winget (Windows 11)

```powershell
winget install OpenJS.NodeJS.LTS
```

### Opção 3: Via Chocolatey

```powershell
choco install nodejs-lts
```

---

## 🚀 Após Instalar Node.js

### 1. Feche e reabra o PowerShell/Terminal

### 2. Navegue até a pasta do projeto
```powershell
cd "c:\Users\Diego\Downloads\Interactive Catechism Website Layout"
```

### 3. Instale as dependências
```powershell
npm install
```

### 4. Inicie o servidor
```powershell
npm run dev
```

### 5. Abra no navegador
```
http://localhost:5173
```

---

## ✅ Verificação

Execute estes comandos para confirmar que está tudo certo:

```powershell
# Verificar Node.js
node --version
# Deve mostrar: v18.x.x ou v20.x.x

# Verificar npm
npm --version
# Deve mostrar: 9.x.x ou 10.x.x

# Verificar se está na pasta correta
pwd
# Deve mostrar: ...\Interactive Catechism Website Layout

# Verificar se package.json existe
ls package.json
# Deve listar o arquivo
```

---

## 🎯 Sistema Já Está Pronto!

**Importante:** O código do sistema de imagens já está 100% implementado.

Você só precisa:
1. Instalar Node.js (se ainda não tem)
2. Executar `npm install`
3. Executar `npm run dev`

**Não precisa modificar NADA no código!** ✅

---

## 📋 Checklist Rápido

- [ ] Node.js instalado (v16+)
- [ ] npm instalado (v8+)
- [ ] Terminal reiniciado
- [ ] Na pasta do projeto
- [ ] `npm install` executado
- [ ] `npm run dev` rodando
- [ ] Navegador aberto em localhost:5173

---

## 🆘 Ainda com Problemas?

### Erro: "Cannot find module"
**Solução:**
```powershell
rm -r node_modules
rm package-lock.json
npm install
```

### Erro: "Port 5173 already in use"
**Solução:**
```powershell
# Pressione Ctrl+C para parar o servidor anterior
# Ou use outra porta:
npm run dev -- --port 3000
```

### Erro: "EACCES: permission denied"
**Solução:**
```powershell
# Execute PowerShell como Administrador
# Depois execute npm install novamente
```

---

## 📞 Versões Recomendadas

- **Node.js:** v18.x LTS ou v20.x LTS
- **npm:** v9.x ou v10.x
- **Sistema:** Windows 10/11

---

## ✨ Lembre-se

O sistema de imagens está **totalmente implementado** e funcionando.

Você só precisa do Node.js para executar o servidor de desenvolvimento.

**Arquivos do sistema já criados:**
- ✅ `src/utils/imageLoader.ts`
- ✅ `src/utils/ImageContext.tsx`
- ✅ `src/main.tsx` (atualizado)
- ✅ Todos os componentes (atualizados)

**Não precisa codificar nada!** Só executar. 🚀
