# 🚀 Guia de Deploy - TypeScript Mastery Dark Punk

Este guia contém instruções detalhadas para fazer deploy da aplicação em diferentes plataformas.

## 📋 Pré-requisitos

- ✅ Node.js 18+ instalado
- ✅ npm ou yarn configurado
- ✅ Build da aplicação testado localmente
- ✅ PWA funcionando em desenvolvimento

## 🔥 Deploy no Vercel (Recomendado)

A Vercel é a plataforma ideal para Next.js e oferece excelente suporte a PWAs.

### 1. Deploy via CLI

```bash
# Instalar Vercel CLI globalmente
npm install -g vercel

# Fazer login na Vercel
vercel login

# Na pasta do projeto
vercel

# Seguir prompts interativos:
# - Set up and deploy "~/typeScript"? [Y/n] Y
# - Which scope? Sua conta
# - Link to existing project? [y/N] N
# - What's your project's name? typescript-mastery-dark-punk
# - In which directory is your code located? ./
```

### 2. Deploy via GitHub

1. **Conectar ao GitHub**:
   - Acesse [vercel.com](https://vercel.com)
   - Login com GitHub
   - "Import Project" > Selecione seu repositório

2. **Configurar Deploy**:
   - Framework Preset: `Next.js`
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`

3. **Variáveis de Ambiente** (opcional):
   ```
   NEXT_PUBLIC_APP_NAME=TypeScript Mastery Dark Punk
   NEXT_PUBLIC_PWA_NAME=TS Mastery
   NODE_ENV=production
   ```

### 3. Configurações PWA na Vercel

```json
// vercel.json (opcional)
{
  "headers": [
    {
      "source": "/sw.js",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=0, must-revalidate"
        }
      ]
    },
    {
      "source": "/manifest.json",
      "headers": [
        {
          "key": "Content-Type",
          "value": "application/manifest+json"
        }
      ]
    }
  ]
}
```

---

## 🌐 Deploy no Netlify

### 1. Deploy Manual

```bash
# Build da aplicação
npm run build

# Instalar Netlify CLI
npm install -g netlify-cli

# Login no Netlify
netlify login

# Deploy
netlify deploy --prod --dir=out
```

### 2. Deploy Contínuo

1. **Conectar Repositório**:
   - Acesse [netlify.com](https://netlify.com)
   - "New site from Git" > Conecte GitHub

2. **Configurações de Build**:
   ```
   Build command: npm run build && npm run export
   Publish directory: out
   ```

3. **Redirects para SPA**:
   ```toml
   # netlify.toml
   [build]
     command = "npm run build"
     publish = "out"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

---

## 🐳 Deploy com Docker

### 1. Dockerfile

```dockerfile
# Dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

### 2. Build e Deploy

```bash
# Build da imagem
docker build -t typescript-mastery .

# Executar localmente
docker run -p 3000:3000 typescript-mastery

# Deploy para registro
docker tag typescript-mastery your-registry/typescript-mastery
docker push your-registry/typescript-mastery
```

---

## ☁️ Deploy na AWS

### 1. AWS Amplify

```bash
# Instalar Amplify CLI
npm install -g @aws-amplify/cli

# Configurar Amplify
amplify configure

# Inicializar projeto
amplify init

# Adicionar hosting
amplify add hosting

# Deploy
amplify publish
```

### 2. AWS S3 + CloudFront

```bash
# Build estático
npm run build
npm run export

# Instalar AWS CLI
aws configure

# Upload para S3
aws s3 sync out/ s3://your-bucket-name --delete

# Invalidar CloudFront
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

---

## 🔧 Validação Pós-Deploy

### 1. Verificar PWA

```bash
# Testar Lighthouse
npx lighthouse https://your-app.com --view

# Verificar pontuações:
# - Performance: 90+
# - PWA: 90+
# - Accessibility: 90+
```

### 2. Testar Funcionalidades

- ✅ **Carregamento**: App carrega em < 3s
- ✅ **Responsivo**: Funciona mobile/desktop  
- ✅ **Offline**: Service Worker ativo
- ✅ **Instalação**: Prompt de instalação aparece
- ✅ **Navegação**: Todas as rotas funcionam
- ✅ **LocalStorage**: Progresso é salvo
- ✅ **Editor**: Monaco Editor carrega
- ✅ **Animações**: Transições suaves

### 3. PWA Checklist

- ✅ **Manifest**: `/manifest.json` acessível
- ✅ **Service Worker**: Registrado e ativo
- ✅ **HTTPS**: Deploy em HTTPS
- ✅ **Icons**: Todos os tamanhos presentes
- ✅ **Meta Tags**: Theme-color, viewport
- ✅ **Cache**: Recursos em cache offline

---

## 🐛 Troubleshooting

### Problema: Service Worker não registra

**Solução**:
```javascript
// Verificar se HTTPS está habilitado
if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
  navigator.serviceWorker.register('/sw.js')
}
```

### Problema: Icons PWA não aparecem

**Solução**:
```bash
# Verificar se todos os tamanhos estão presentes
ls public/icons/
# Deve conter: 72x72, 96x96, 128x128, 144x144, 152x152, 192x192, 384x384, 512x512
```

### Problema: Build falha por falta de memória

**Solução**:
```bash
# Aumentar limite de memória Node.js
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

### Problema: Monaco Editor não carrega

**Solução**:
```javascript
// next.config.js
const nextConfig = {
  webpack: (config) => {
    config.module.rules.push({
      test: /\.worker\.js$/,
      use: { loader: 'worker-loader' }
    });
    return config;
  }
};
```

---

## 📊 Monitoramento

### 1. Analytics

```javascript
// Google Analytics 4
// pages/_app.js
import { GoogleAnalytics } from '@next/third-parties/google'

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <GoogleAnalytics gaId="G-XYZ" />
    </>
  )
}
```

### 2. Performance Monitoring

```javascript
// Sentry para error tracking
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
});
```

### 3. Uptime Monitoring

- **UptimeRobot**: Monitor gratuito de uptime
- **Pingdom**: Monitor profissional
- **AWS CloudWatch**: Para deploys na AWS

---

## 🎯 Otimizações de Produção

### 1. Performance

```javascript
// next.config.js
const nextConfig = {
  images: {
    unoptimized: true // Para deploy estático
  },
  trailingSlash: true,
  experimental: {
    optimizeCss: true
  }
};
```

### 2. SEO

```javascript
// layout.tsx
export const metadata = {
  title: 'TypeScript Mastery Dark Punk',
  description: 'Aprenda TypeScript com estilo futurista',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://your-domain.com',
    title: 'TypeScript Mastery Dark Punk',
    description: 'Aprenda TypeScript com estilo futurista',
    images: ['/og-image.png']
  }
};
```

### 3. Cache Estratégico

```javascript
// next.config.js com cache headers
const nextConfig = {
  async headers() {
    return [
      {
        source: '/_next/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      }
    ];
  }
};
```

---

**Deploy realizado com sucesso! 🎉**

Para suporte adicional, consulte a documentação específica de cada plataforma.
