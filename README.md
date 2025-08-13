# 🚀 TypeScript Mastery Dark Punk

Uma aplicação web interativa para aprender TypeScript com estilo dark punk futurista! 

![TypeScript Mastery](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)

## 🎯 Características

### ✨ Visual Dark Punk Futurista
- **Tema escuro** com cores neon (roxo, azul, verde)
- **Animações suaves** com Framer Motion
- **Tipografia cyber** com JetBrains Mono
- **Efeitos de brilho** e gradientes animados
- **Interface responsiva** para desktop e mobile

### 📚 Sistema de Aprendizado
- **Módulos organizados** por dificuldade e tópicos
- **Teoria interativa** com explicações detalhadas
- **Editor de código** integrado com Monaco Editor
- **Exemplos práticos** executáveis em tempo real
- **Quiz interativo** com diferentes tipos de questões

### 🏆 Gamificação
- **Sistema de pontuação** (XP) baseado em performance
- **Níveis de usuário** com títulos especiais
- **Badges colecionáveis** com diferentes raridades
- **Sistema de streak** para estudos consecutivos
- **Progresso visual** com barras animadas

### 💾 Persistência de Dados
- **localStorage** para progresso offline
- **Auto-save** do progresso do usuário
- **Histórico completo** de módulos e pontuações
- **Recuperação de sessão** automática

### 📱 PWA (Progressive Web App)
- **Instalável** em dispositivos móveis e desktop
- **Funcionamento offline** com service workers
- **Cache inteligente** para recursos estáticos
- **Manifest configurado** com ícones e cores

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### 1. Instalação
```bash
# Clone o repositório (ou baixe os arquivos)
cd typeScript

# Instale as dependências
npm install
```

### 2. Desenvolvimento
```bash
# Execute em modo de desenvolvimento
npm run dev

# Aplicação estará disponível em http://localhost:3000
```

### 3. Build de Produção
```bash
# Crie build otimizado
npm run build

# Execute versão de produção
npm start
```

### 4. Teste PWA Local
```bash
# 1. Faça o build
npm run build

# 2. Execute localmente
npm start

# 3. Acesse http://localhost:3000
# 4. Abra DevTools > Application > Service Workers
# 5. Verifique se o SW está ativo
# 6. Teste instalação via "+" na barra de endereço
```

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router (Next.js 14)
│   ├── globals.css        # Estilos globais com tema dark punk
│   ├── layout.tsx         # Layout raiz com PWA meta tags
│   └── page.tsx           # Página principal
├── components/            # Componentes React
│   ├── ui/               # Componentes base (Button, Card, ProgressBar)
│   ├── EditorDeCodigo.tsx      # Editor Monaco integrado
│   ├── ListaDeModulos.tsx      # Grid de módulos disponíveis
│   ├── ModuloDetalhe.tsx       # Visualização detalhada do módulo
│   └── SistemaDePontuacao.tsx  # Dashboard de progresso e badges
├── data/                  # Dados estáticos
│   └── modules.ts         # Módulos de aprendizado TypeScript
├── hooks/                 # React Hooks customizados
│   └── useLocalStorage.ts # Persistência e gerenciamento de estado
├── types/                 # Definições TypeScript
│   └── index.ts          # Interfaces e tipos da aplicação
public/                    # Arquivos estáticos
├── icons/                # Ícones PWA (72x72 até 512x512)
├── manifest.json         # Manifest PWA
├── sw.js                 # Service Worker
└── favicon.ico           # Favicon
```

## 🎮 Como Usar

### 1. Navegação Principal
- **Módulos**: Lista todos os módulos disponíveis
- **Perfil**: Visualize progresso, badges e estatísticas

### 2. Estudando um Módulo
1. **Teoria**: Leia conceitos e explicações
2. **Exemplos**: Execute código interativo
3. **Quiz**: Teste conhecimentos com questões

### 3. Sistema de Progresso
- **XP**: Ganhe pontos completando módulos
- **Níveis**: Progrida de Beginner a TypeScript Master
- **Badges**: Colete conquistas especiais
- **Streak**: Mantenha sequência de estudos

### 4. PWA Features
- **Instalação**: Clique no ícone de instalação do navegador
- **Offline**: Use mesmo sem internet (após primeira visita)
- **Notificações**: Receba lembretes para estudar

## 🎨 Personalização do Tema

O tema dark punk pode ser customizado editando `tailwind.config.js`:

```javascript
colors: {
  'neon-purple': '#8b5cf6',    // Roxo principal
  'neon-blue': '#06b6d4',      // Azul neon
  'neon-green': '#10b981',     // Verde neon
  'dark-bg': '#0f0f23',        // Fundo escuro
  'dark-surface': '#1a1a2e',   // Superfícies
}
```

## 🛠️ Tecnologias Utilizadas

### Core
- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **React 18** - Biblioteca de UI

### Styling
- **TailwindCSS** - Framework CSS utilitário
- **Framer Motion** - Animações suaves
- **Custom CSS** - Efeitos neon e cyber

### Code Editor
- **Monaco Editor** - Editor de código do VS Code
- **@monaco-editor/react** - Integração React

### PWA
- **next-pwa** - Service Worker e cache
- **Workbox** - Estratégias de cache avançadas

### Icons & UI
- **Lucide React** - Ícones modernos
- **Custom Components** - Componentes estilizados

## 📱 Deploy

### Vercel (Recomendado)
```bash
# 1. Instale Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Configure domínio customizado (opcional)
```

### Netlify
```bash
# 1. Build local
npm run build

# 2. Upload pasta 'out' para Netlify
# 3. Configure redirects para SPA
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🧪 Testes PWA

### Chrome DevTools
1. F12 > Application > Service Workers
2. Verifique registro e status
3. Test cache em Network > Offline

### Lighthouse
1. F12 > Lighthouse
2. Execute auditoria PWA
3. Verifique pontuação 90+

### Mobile Testing
1. Acesse via móvel
2. Menu > "Adicionar à tela inicial"
3. Teste funcionamento offline

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📝 Licença

MIT License - veja [LICENSE](LICENSE) para detalhes.

## 🎯 Próximas Features

- [ ] Modo escuro/claro toggle
- [ ] Mais módulos de TypeScript avançado
- [ ] Sistema de conquistas sociais
- [ ] Exportar progresso
- [ ] Temas customizáveis
- [ ] Integração com GitHub
- [ ] Desafios de código timed
- [ ] Ranking global

---

**Desenvolvido com ❤️ e muito TypeScript**

Para dúvidas ou sugestões, abra uma issue no repositório!
