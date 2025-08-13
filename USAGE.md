# 📚 Guia de Uso - TypeScript Mastery Dark Punk

Este guia explica como usar todas as funcionalidades da aplicação.

## 🏠 Página Inicial

### Interface Principal
- **Header**: Logo, nome do usuário, nível e pontuação
- **Navegação**: Módulos e Perfil
- **Grid de Módulos**: Cards com informações de cada módulo

### Informações dos Módulos
- **Ícone e Título**: Identificação visual
- **Dificuldade**: Beginner, Intermediate, Advanced
- **Tempo Estimado**: Duração aproximada em minutos
- **Pré-requisitos**: Módulos que devem ser completados antes
- **Progresso**: Barra mostrando avanço atual

## 📖 Estudando um Módulo

### 1. Aba Teoria
- **Conceitos fundamentais** sobre o tópico
- **Pontos importantes** destacados
- **Dicas práticas** para memorização
- **Exemplos conceituais**

### 2. Aba Exemplos
- **Editor de código interativo** (Monaco Editor)
- **Código editável** em tempo real
- **Botão "Executar"** para ver resultados
- **Output esperado** para comparação
- **Explicações detalhadas**

#### Como usar o Editor:
```typescript
// 1. Edite o código diretamente no editor
let nome: string = "João";
console.log(`Olá, ${nome}!`);

// 2. Clique em "Executar" para ver o resultado
// 3. Compare com o output esperado
// 4. Experimente variações do código
```

### 3. Aba Quiz
- **Questões de múltipla escolha**
- **Verdadeiro ou Falso**
- **Completar código**
- **Preencher lacunas**

#### Tipos de Questões:

**Múltipla Escolha:**
```
Qual é a forma correta de declarar um array?
( ) let nums: number = [1, 2, 3];
(•) let nums: number[] = [1, 2, 3];
( ) let nums: array<number> = [1, 2, 3];
```

**Completar Código:**
```typescript
// Complete o código:
let usuario: [_____, _____] = ["Maria", 28];
// Resposta: string, number
```

## 🏆 Sistema de Pontuação

### XP (Experience Points)
- **Quiz Completo**: 100-1000 XP baseado na pontuação
- **Módulo Finalizado**: Bonus de conclusão
- **Sequência de Estudos**: XP adicional por consistência

### Níveis
- **Nível 1-4**: Beginner (0-4.999 XP)
- **Nível 5-9**: Intermediate (5.000-9.999 XP)  
- **Nível 10-14**: Advanced Coder (10.000-14.999 XP)
- **Nível 15-19**: Senior Developer (15.000-19.999 XP)
- **Nível 20+**: TypeScript Master (20.000+ XP)

### Badges
- **Pontuação Perfeita** 🎯: 100% no quiz
- **Excelente** ⭐: 90%+ no quiz
- **Mestre Avançado** 🏆: Completar módulo avançado
- **Sequência** 🔥: 7 dias consecutivos
- **Colecionador** 💎: 10 badges conquistados

## 📊 Página de Perfil

### Informações do Usuário
- **Nome e título atual**
- **Nível e XP total**
- **Progresso para próximo nível**
- **Estatísticas gerais**

### Badges Conquistados
- **Grid visual** com todos os badges
- **Raridades**: Comum, Raro, Épico, Lendário
- **Data de conquista**
- **Descrição detalhada**

### Estatísticas
- **Sequência atual** de estudos
- **Módulos completados**
- **Tempo total de estudo**
- **Precisão média** nos quizzes

### Próximos Objetivos
- **Metas automáticas** baseadas no progresso
- **Sugestões de estudo**
- **Conquistas próximas**

## 💾 Salvamento de Progresso

### Automático
- **localStorage**: Progresso salvo automaticamente
- **Sem login necessário**: Funciona offline
- **Backup local**: Dados persistem entre sessões

### Dados Salvos
- Módulos completados
- Pontuações dos quizzes
- Badges conquistados
- Sequência de estudos
- Tempo gasto por módulo

### Recuperação
```javascript
// Para desenvolvedores: acessar dados salvos
const progress = localStorage.getItem('typescript-mastery-progress');
console.log(JSON.parse(progress));
```

## 📱 Funcionalidades PWA

### Instalação
1. **Desktop**: Clique no ícone de instalação na barra de endereço
2. **Mobile**: "Adicionar à tela inicial" no menu do navegador
3. **Chrome**: Menu ⋮ > "Instalar TypeScript Mastery"

### Uso Offline
- **Service Worker** ativo em produção
- **Cache inteligente** de recursos estáticos
- **Funcionalidade completa** sem internet (após primeira visita)

### Notificações
- **Lembretes de estudo** (planejado para versões futuras)
- **Conquistas de badges**
- **Metas alcançadas**

## 🎮 Dicas de Gamificação

### Maximizar XP
1. **Estude diariamente** para manter sequência
2. **Complete módulos** com alta pontuação
3. **Revise conceitos** nos exemplos interativos
4. **Tente alcançar 100%** nos quizzes

### Conquistar Badges
- **Pontue perfeitamente** para badges épicos
- **Mantenha consistência** para badges de sequência
- **Complete módulos avançados** para badges lendários
- **Explore todos os recursos** da aplicação

### Progressão Eficiente
1. **Siga a ordem** dos pré-requisitos
2. **Leia toda a teoria** antes dos exemplos
3. **Experimente variações** no editor
4. **Refaça quizzes** se necessário

## 🔧 Configurações Avançadas

### Personalização (para desenvolvedores)
```javascript
// Modificar tema em tailwind.config.js
colors: {
  'neon-purple': '#8b5cf6',  // Roxo principal
  'neon-blue': '#06b6d4',    // Azul neon
  'neon-green': '#10b981',   // Verde neon
}
```

### Debug Mode
```javascript
// Console do navegador
localStorage.setItem('typescript-mastery-debug', 'true');
// Recarregue a página para ver logs detalhados
```

### Reset Progresso
```javascript
// Console do navegador - CUIDADO: Remove todo progresso!
localStorage.removeItem('typescript-mastery-progress');
location.reload();
```

## 🎯 Melhores Práticas

### Para Estudantes
1. **Dedique tempo regular** (15-30 min por dia)
2. **Não tenha pressa** - entenda os conceitos
3. **Experimente o código** - modifique os exemplos
4. **Anote dúvidas** e pesquise mais sobre elas
5. **Pratique fora da app** com projetos reais

### Para Educadores
1. **Use como material complementar**
2. **Incentive exploração** dos exemplos
3. **Discuta os conceitos** em grupos
4. **Crie desafios adicionais** baseados nos módulos
5. **Monitore progresso** dos estudantes

## 🚀 Funcionalidades Futuras

### Em Desenvolvimento
- [ ] **Modo competitivo** com ranking
- [ ] **Módulos avançados** (decorators, metaprogramming)
- [ ] **Sistema de conquistas** expandido
- [ ] **Exportar certificados** de conclusão
- [ ] **Integração GitHub** para projetos práticos

### Solicitadas pela Comunidade
- [ ] **Modo claro/escuro** toggle
- [ ] **Temas customizáveis**
- [ ] **Questões da comunidade**
- [ ] **Fórum de discussão**
- [ ] **Mentoria online**

## ❓ FAQ

**P: Posso usar offline?**
R: Sim! Após a primeira visita, a app funciona completamente offline.

**P: Meu progresso é salvo?**
R: Sim, automaticamente no localStorage do seu navegador.

**P: Funciona no celular?**
R: Perfeitamente! A interface é totalmente responsiva.

**P: Como resetar meu progresso?**
R: Use o console do navegador com o comando de reset (veja seção avançada).

**P: Posso contribuir com conteúdo?**
R: Atualmente não, mas planejamos abrir para contribuições da comunidade.

---

**Aproveite sua jornada no TypeScript! 🚀✨**
