# 🚀 Guia de Inicialização Rápida

## ⚡ Como testar o sistema de imagens

### 1. Adicione suas fotos
```bash
# Coloque suas imagens na pasta src/fotos/
# Formatos suportados: .jpg, .jpeg, .png, .gif, .webp
```

### 2. Instale as dependências (se ainda não instalou)
```powershell
npm install
```

### 3. Inicie o servidor de desenvolvimento
```powershell
npm run dev
```

### 4. Abra no navegador
```
http://localhost:5173
```

---

## 🎮 Teste o Sistema

### O que você verá:

1. **Tela Inicial** → Clique em "Começar"
2. **Jogo da Estrela** → 5 fotos únicas, encontre a estrela em cada uma
3. **Agradecimento** → Transição
4. **Slideshow Varal** → Fotos penduradas balançando
5. **Slideshow Chuva** → Fotos caindo como chuva
6. **Slideshow Giro** → Carrossel 3D girando
7. **Menu Final** → Botão "Ver Galeria Completa"
8. **Galeria** → Grid com TODAS as fotos

---

## 🔍 Verificar se funcionou

### Console do navegador (F12):
Você deve ver:
```
📸 Catechism App: 80 photos loaded
✅ Loaded 80 images from /fotos
```

### Se não aparecer fotos:
1. Verifique se as imagens estão em `src/fotos/`
2. Verifique se o servidor foi reiniciado após adicionar fotos
3. Abra o console (F12) para ver erros

---

## 📊 Componentes e Quantidade de Fotos

| Componente | Fotos Usadas | Comportamento |
|------------|--------------|---------------|
| Jogo da Estrela | 5 únicas | Sorteadas no início, sem repetir |
| Slideshow Varal | Grupos de 6 | Alterna entre grupos |
| Slideshow Chuva | 12 aleatórias | Regenera a cada 7s |
| Slideshow Giro | Todas | Carrossel com 100% |
| Galeria | Todas | Grid completo |

---

## 🛠️ Troubleshooting

### Problema: "Nenhuma foto aparece"
**Solução:**
1. Verifique se as fotos estão em `src/fotos/` (não `public/fotos`)
2. Reinicie o servidor (`Ctrl+C` e depois `npm run dev`)
3. Limpe o cache do navegador (`Ctrl+Shift+R`)

### Problema: "Apenas algumas fotos aparecem"
**Solução:**
- Verifique o formato dos arquivos (apenas .jpg, .jpeg, .png, .gif, .webp)
- Renomeie arquivos com caracteres especiais

### Problema: "Erros no console"
**Solução:**
- Execute `npm install` novamente
- Verifique se todas as dependências estão instaladas

---

## ✅ Checklist de Verificação

- [ ] Fotos estão em `src/fotos/`
- [ ] Servidor foi reiniciado após adicionar fotos
- [ ] Console mostra "X photos loaded"
- [ ] Jogo da Estrela mostra fotos reais
- [ ] Slideshows mostram fotos diferentes
- [ ] Galeria mostra todas as fotos em grid
- [ ] Lightbox abre ao clicar na foto

---

## 🎯 Próximos Passos (Opcional)

### Para customizar:
- **Quantidade de fotos no jogo:** Edite `getRandomPhotos(5)` em `JogoEstrela.tsx`
- **Fotos por grupo no varal:** Edite `photosPerSet = 6` em `SlideshowVaral.tsx`
- **Velocidade dos slideshows:** Edite `DISPLAY_TIME` em cada slideshow
- **Tamanho do grid:** Edite classes Tailwind em `Galeria.tsx`

---

## 🎨 Arquitetura

```
Usuário adiciona fotos em /fotos
        ↓
main.tsx detecta via import.meta.glob
        ↓
imageLoader.ts processa e armazena
        ↓
ImageContext.tsx distribui via React Context
        ↓
Componentes acessam via useImages()
        ↓
Fotos aparecem em todos os lugares
```

---

## 📞 Suporte

Se tudo estiver correto mas ainda não funcionar:
1. Verifique o console do navegador (F12)
2. Verifique o terminal onde o servidor está rodando
3. Certifique-se que está usando Node.js 16+ e npm 8+

**Versão mínima:**
- Node.js: 16.x ou superior
- npm: 8.x ou superior

Verifique com:
```powershell
node --version
npm --version
```

---

✨ **O sistema está pronto! Basta adicionar as fotos e iniciar o servidor.** ✨
