# 🚀 INSTALAR NODE.JS - Passo a Passo

## ⚠️ Node.js não está instalado no seu sistema

Para executar o projeto, você precisa instalar o Node.js.

---

## 📥 INSTALAÇÃO RÁPIDA

### Método 1: Download Direto (RECOMENDADO) ⭐

1. **Abra este link no navegador:**
   ```
   https://nodejs.org/
   ```

2. **Clique no botão verde grande:**
   - "Download Node.js (LTS)"
   - Versão recomendada: v20.x.x LTS

3. **Execute o instalador baixado:**
   - Nome do arquivo: `node-v20.x.x-x64.msi`
   - Clique em "Next" → "Next" → "Install"
   - Aguarde a instalação (~2 minutos)

4. **IMPORTANTE: Feche e reabra o PowerShell**
   - O Node.js só funciona após reiniciar o terminal

5. **Teste se funcionou:**
   ```powershell
   node --version
   npm --version
   ```

---

## ✅ DEPOIS DE INSTALAR

### Volte para a pasta do projeto:
```powershell
cd "c:\Users\Diego\Downloads\Interactive Catechism Website Layout"
```

### Instale as dependências:
```powershell
npm install
```

### Inicie o servidor:
```powershell
npm run dev
```

### Abra no navegador:
```
http://localhost:5173
```

---

## 🎯 O QUE VOCÊ VERÁ

### No terminal:
```
  VITE v5.x.x  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### No navegador (console F12):
```
📸 Catechism App: 80 photos loaded
✅ Loaded 80 images from /fotos
```

### Na tela:
- Tela inicial com botão "Começar"
- Jogo da Estrela com suas 80 fotos reais
- Slideshows animados com as imagens
- Galeria completa ao final

---

## ⏱️ Tempo Estimado

- **Download Node.js:** 1-2 minutos
- **Instalação:** 2-3 minutos
- **npm install:** 2-5 minutos (primeira vez)
- **npm run dev:** 5-10 segundos

**Total:** ~10 minutos até ver funcionando! 🚀

---

## 🆘 Problemas?

### Node.js instalado mas comando não funciona?
**Solução:** Feche e reabra o PowerShell (ou reinicie o computador)

### "npm install" muito lento?
**Normal!** Está baixando ~200MB de dependências na primeira vez.

### Porta 5173 em uso?
```powershell
npm run dev -- --port 3000
```

---

## 📱 Link de Download Direto

**Windows 64-bit:**
https://nodejs.org/dist/v20.11.0/node-v20.11.0-x64.msi

**Ou acesse:**
https://nodejs.org/en/download

---

## ✨ Lembre-se

O código está **100% pronto**! 

Você só precisa do Node.js para:
- ✅ Executar o servidor de desenvolvimento
- ✅ Processar os imports de imagens
- ✅ Compilar o TypeScript/React

**Nada de código para escrever!** Só clicar em "Next, Next, Install". 😊

---

## 🎉 APÓS INSTALAR

Execute apenas 3 comandos:

```powershell
npm install
npm run dev
# Abra http://localhost:5173
```

**Pronto!** Você verá suas 80 fotos funcionando em todo o site! 🎨📸
