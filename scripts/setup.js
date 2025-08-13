#!/usr/bin/env node

/**
 * Script de setup para TypeScript Mastery Dark Punk
 * Execute: node scripts/setup.js
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 Configurando TypeScript Mastery Dark Punk...\n');

// Criar ícones simples para PWA
const createPWAIcons = () => {
  console.log('📱 Criando ícones PWA...');
  
  const iconsDir = path.join(__dirname, '../public/icons');
  
  if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
  }
  
  const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
  
  sizes.forEach(size => {
    const svgContent = `
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#06b6d4;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#10b981;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" fill="#0f0f23"/>
  <circle cx="${size/2}" cy="${size/2}" r="${size/3}" fill="url(#grad)" opacity="0.8"/>
  <text x="${size/2}" y="${size/2 + 8}" text-anchor="middle" fill="white" font-family="monospace" font-size="${size/8}" font-weight="bold">TS</text>
</svg>`;
    
    // Para este exemplo, vamos criar um arquivo placeholder
    const placeholder = `<!-- PWA Icon ${size}x${size} placeholder -->`;
    fs.writeFileSync(path.join(iconsDir, `icon-${size}x${size}.png`), placeholder);
  });
  
  console.log('✅ Ícones PWA criados');
};

// Verificar dependências
const checkDependencies = () => {
  console.log('📦 Verificando dependências...');
  
  const packageJsonPath = path.join(__dirname, '../package.json');
  
  if (!fs.existsSync(packageJsonPath)) {
    console.log('❌ package.json não encontrado');
    return false;
  }
  
  console.log('✅ package.json encontrado');
  return true;
};

// Criar arquivos de desenvolvimento
const createDevFiles = () => {
  console.log('🛠️ Criando arquivos de desenvolvimento...');
  
  // .env.local
  const envContent = `# TypeScript Mastery Dark Punk - Development
NEXT_PUBLIC_APP_NAME="TypeScript Mastery Dark Punk"
NEXT_PUBLIC_APP_VERSION="1.0.0"
NEXT_PUBLIC_PWA_NAME="TS Mastery"
NODE_ENV="development"
`;
  
  fs.writeFileSync(path.join(__dirname, '../.env.local'), envContent);
  console.log('✅ .env.local criado');
  
  // Script de desenvolvimento
  const devScript = `#!/bin/bash
echo "🚀 Iniciando TypeScript Mastery Dark Punk..."
echo "📱 Acesse http://localhost:3000"
echo "🔧 Para testar PWA, faça build e start"
npm run dev
`;
  
  fs.writeFileSync(path.join(__dirname, '../dev.sh'), devScript);
  console.log('✅ Script de desenvolvimento criado');
};

// Instruções finais
const showInstructions = () => {
  console.log('\n🎉 Setup concluído com sucesso!\n');
  console.log('📋 Próximos passos:');
  console.log('   1. npm install (instalar dependências)');
  console.log('   2. npm run dev (executar em desenvolvimento)');
  console.log('   3. Acesse http://localhost:3000');
  console.log('   4. Para PWA: npm run build && npm start\n');
  
  console.log('🎯 Features incluídas:');
  console.log('   ✅ Next.js 14 com App Router');
  console.log('   ✅ TypeScript configurado');
  console.log('   ✅ TailwindCSS com tema dark punk');
  console.log('   ✅ PWA com service worker');
  console.log('   ✅ Monaco Editor integrado');
  console.log('   ✅ Sistema de gamificação');
  console.log('   ✅ Progresso em localStorage');
  console.log('   ✅ Módulos de aprendizado TypeScript\n');
  
  console.log('📚 Para mais informações, veja:');
  console.log('   - README.md (documentação completa)');
  console.log('   - DEPLOY.md (guia de deploy)');
  console.log('   - src/data/modules.ts (conteúdo dos módulos)\n');
  
  console.log('🐛 Em caso de problemas:');
  console.log('   - Verifique Node.js 18+');
  console.log('   - Execute npm install');
  console.log('   - Consulte a documentação\n');
  
  console.log('Bom aprendizado! 🚀✨');
};

// Executar setup
const main = () => {
  try {
    if (checkDependencies()) {
      createPWAIcons();
      createDevFiles();
      showInstructions();
    }
  } catch (error) {
    console.error('❌ Erro durante setup:', error.message);
    process.exit(1);
  }
};

main();
