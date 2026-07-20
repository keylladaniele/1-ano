# 💙 1 Ano Juntos — Site Comemorativo para Davi

> *Um piquenique romântico geek com memórias interativas, quiz e uma carta de amor surpresa.*

---

## 🗂️ Estrutura do Projeto

```
src/
├── components/
│   ├── AudioPlayer.tsx     # Player global de "Into the Sun" - BTS
│   ├── Journey.tsx         # Layout principal com grid das 8 memórias
│   ├── MemoryCard.tsx      # Cartão individual animado (bloqueado/desbloqueado)
│   ├── ProgressBar.tsx     # Barra de progresso visual (X/8 memórias)
│   ├── QuizModal.tsx       # Modal com pergunta, feedback de erro e confete
│   └── FinalSurprise.tsx   # Carta de amor + carrossel de fotos (8/8)
├── contexts/
│   └── MemoriesContext.tsx # Estado global com localStorage persistence
├── data/
│   └── memories.ts         # ⭐ As 8 memórias com histórias, perguntas e respostas
├── types/
│   └── index.ts            # Interfaces TypeScript (Memory, QuizOption, etc.)
├── App.tsx                 # Componente raiz
├── main.tsx                # Entry point
└── index.css               # Estilos globais + animações customizadas
```

---

## 🚀 Como Rodar

### 1. Instalar dependências

```bash
npm install
```

### 2. Instalar shadcn/ui (necessário para Dialog e Card)

```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add dialog card
```

### 3. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

O site abrirá automaticamente em `http://localhost:3000`

---

## ✏️ Como Customizar

### 📝 Editar as histórias e perguntas

Abra `src/data/memories.ts` e edite os campos de cada memória:

```typescript
{
  title: 'O Início Inusitado',
  fullStory: 'Sua história aqui...',
  quizQuestion: 'Sua pergunta aqui?',
  quizOptions: [
    { id: 'a', text: 'Opção A' },
    { id: 'b', text: 'Opção B' }, // ← correctAnswerId: 'b'
  ],
  correctAnswerId: 'b',
}
```

### 🎵 Adicionar a música

Coloque o arquivo de áudio em:
```
public/audio/bts-into-the-sun.mp3
```

Ou edite `App.tsx` para usar uma URL externa:
```tsx
<AudioPlayer songUrl="https://sua-url-do-audio.mp3" />
```

### 📸 Adicionar as fotos do carrossel

1. Coloque as fotos em `public/images/memories/`
2. Edite `src/data/memories.ts` na seção `photoCarouselConfig`:

```typescript
export const photoCarouselConfig = [
  {
    id: 'photo-1',
    src: '/images/memories/foto-picnic.jpg',  // ← Seu path real
    caption: 'No piquenique do pedido',
  },
  // ...
];
```

### 💌 Editar a carta de amor

Em `src/data/memories.ts`, edite o objeto `finalLoveLetterConfig`:

```typescript
export const finalLoveLetterConfig = {
  title: 'Uma Carta Para Você',
  subtitle: '1 Ano de Amor',
  content: `
    Meu Davi,
    
    Seu texto aqui...
  `,
};
```

### 🎨 Alterar cores

As cores estão definidas em dois lugares:

1. **`src/index.css`** → Variáveis CSS (`:root`)
2. **`tailwind.config.ts`** → Tokens de design Tailwind

A paleta atual é:
| Token | Cor | Hex |
|-------|-----|-----|
| sky-pastel | Azul céu | `#bfdbfe` |
| grass-pastel | Verde grama | `#bbf7d0` |
| blush-pastel | Rosa claro | `#fce7f3` |
| lavender-pastel | Lavanda | `#e9d5ff` |
| cream | Creme | `#fef9f0` |

---

## 📦 Deploy

### Vercel (recomendado — gratuito)

```bash
npm run build
npx vercel --prod
```

### Netlify

```bash
npm run build
# Faça upload da pasta /dist no painel do Netlify
```

---

## 🔧 Stack Técnica

| Tecnologia | Versão | Uso |
|---|---|---|
| React | 18 | UI |
| TypeScript | 5 | Tipagem estrita |
| Vite | 5 | Build tool |
| Tailwind CSS | 3.4 | Estilização |
| shadcn/ui | latest | Dialog e Card |
| Framer Motion | 11 | Animações |
| Lucide React | 0.383 | Ícones |

---

## 💡 TODOs (Checklist antes de enviar)

- [ ] Adicionar arquivo de áudio em `/public/audio/bts-into-the-sun.mp3`
- [ ] Adicionar fotos em `/public/images/memories/`
- [ ] Revisar e personalizar histórias em `src/data/memories.ts`
- [ ] Personalizar a carta de amor em `finalLoveLetterConfig`
- [ ] Adicionar favicon em `/public/favicon.svg`
- [ ] Adicionar imagem OG em `/public/images/og-cover.jpg`
- [ ] Fazer deploy e enviar o link para o Davi 💙

---

*Feito com muito amor e um pouquinho de TypeScript* 💜
