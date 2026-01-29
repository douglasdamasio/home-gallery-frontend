# Home Gallery - Frontend 🖼️

Frontend da aplicação Home Gallery - Interface moderna tipo Google Fotos para visualização de fotos e vídeos locais.

## Tecnologias

- React 18
- TypeScript
- Vite
- CSS Grid
- Fetch API

## Funcionalidades

- ✅ Interface moderna tipo Google Fotos / iOS Photos
- ✅ Agrupamento por data (Hoje, Ontem, Mês/Ano)
- ✅ Scroll infinito com lazy loading
- ✅ Modal fullscreen para visualização
- ✅ Navegação por teclado (← →)
- ✅ Filtros por tipo (fotos/vídeos)
- ✅ Filtros por data
- ✅ Skeleton loading durante carregamento
- ✅ Responsive design

## Requisitos

- Node.js 18+
- npm ou yarn

```bash
node --version
npm --version
```

## Instalação

### 1. Clonar o repositório

```bash
git clone https://github.com/SEU_USUARIO/home-gallery-frontend.git
cd home-gallery-frontend
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar API Backend

Edite o arquivo `src/api.ts` e configure a URL do backend:

```typescript
const API_BASE_URL = "http://127.0.0.1:8000";
```

## Executar

### Modo Desenvolvimento

```bash
npm run dev
```

O frontend estará rodando em: `http://127.0.0.1:5173`

### Build para Produção

```bash
npm run build
```

Os arquivos otimizados estarão em: `dist/`

### Preview do Build

```bash
npm run preview
```

## Estrutura de Arquivos

```
frontend/
├── src/
│   ├── main.tsx           # Entry point
│   ├── App.tsx            # Componente principal
│   ├── api.ts             # Cliente da API
│   ├── components/
│   │   ├── Gallery.tsx           # Galeria principal
│   │   ├── MediaGrid.tsx         # Grid de mídias
│   │   ├── MediaThumbnail.tsx    # Item individual
│   │   ├── ModalViewer.tsx       # Visualizador fullscreen
│   │   ├── Header.tsx            # Cabeçalho
│   │   ├── DateRangeFilter.tsx   # Filtro de datas
│   │   ├── TimelineView.tsx      # Visualização timeline
│   │   └── ProgressiveImage.tsx  # Carregamento progressivo
│   └── hooks/
│       └── useLazyLoad.ts        # Hook de lazy loading
├── package.json
├── tsconfig.json
├── vite.config.ts
└── index.html
```

## Componentes Principais

### Gallery
Componente principal que orquestra toda a galeria:
- Gerencia estado de mídia
- Implementa scroll infinito
- Controla filtros e modal

### MediaGrid
Grid responsivo que exibe as thumbnails:
- CSS Grid com auto-fill
- Agrupamento por data
- Lazy loading de imagens

### MediaThumbnail
Item individual da galeria:
- Progressive loading
- Skeleton enquanto carrega
- Badges para vídeos

### ModalViewer
Visualizador fullscreen:
- Navegação por teclado
- Zoom e pan (futuro)
- Informações EXIF
- Player de vídeo nativo

### DateRangeFilter
Filtro de período de datas:
- Calendário de início e fim
- Validação de datas
- Reset de filtros

### TimelineView
Visualização em linha do tempo:
- Agrupamento por data
- Headers de seção
- Scroll suave

## Atalhos de Teclado

No modal de visualização:
- `ESC` - Fechar modal
- `←` - Mídia anterior
- `→` - Próxima mídia

## Configuração

### API Base URL

Edite `src/api.ts`:

```typescript
const API_BASE_URL = "http://seu-servidor.com:8000";
```

### Itens por Página

Edite `src/components/Gallery.tsx`:

```typescript
const ITEMS_PER_PAGE = 100; // Ajuste conforme necessário
```

### Tamanho das Thumbnails

Edite `src/components/MediaGrid.css`:

```css
.media-grid {
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}
```

## Performance

### Lazy Loading
- Imagens carregadas apenas quando visíveis
- Intersection Observer API
- Threshold configurável

### Scroll Infinito
- Carrega mais itens ao chegar no fim
- Debounce para evitar requisições duplicadas
- Estado de loading visual

### Otimizações
- Thumbnails otimizados (nunca carrega arquivos originais no grid)
- Skeleton loading para feedback visual
- Memoização de componentes pesados
- CSS Grid para layout eficiente

## Desenvolvimento

### Adicionar novo filtro

1. Adicione estado no `Gallery.tsx`
2. Crie componente de filtro
3. Passe para API em `api.ts`

### Customizar tema

Edite `src/index.css`:

```css
:root {
  --primary-color: #007aff;
  --background-color: #000;
  --text-color: #fff;
}
```

### Adicionar nova visualização

1. Crie componente em `src/components/`
2. Adicione rota ou toggle no `App.tsx`
3. Estilize com CSS module ou arquivo .css dedicado

## Troubleshooting

### CORS errors
Certifique-se que o backend está configurado com CORS correto:
```python
# backend/settings.py
CORS_ORIGINS = ["http://127.0.0.1:5173"]
```

### Vídeos não carregam
Verifique se o backend tem FFmpeg instalado e está gerando thumbnails.

### Performance lenta
- Reduza `ITEMS_PER_PAGE`
- Verifique Network tab no DevTools
- Confirme que está usando thumbnails e não arquivos originais

### Build errors
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

## Backend

Este frontend funciona com o backend Python:
- Repositório: [home-gallery-backend](https://github.com/SEU_USUARIO/home-gallery-backend)

## Próximas Funcionalidades

- [ ] Busca por texto
- [ ] Filtros avançados
- [ ] Favoritos
- [ ] Álbuns personalizados
- [ ] Compartilhamento
- [ ] Edição básica de fotos
- [ ] Suporte a RAW
- [ ] PWA / Offline support

## Licença

Uso pessoal livre.

---

Desenvolvido com ❤️ para uso local
