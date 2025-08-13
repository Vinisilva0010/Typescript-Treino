import { LearningModule } from '@/types';

export const typescriptModules: LearningModule[] = [
  {
    id: 'basic-types',
    title: 'Tipos Básicos',
    description: 'Aprenda os tipos fundamentais do TypeScript: string, number, boolean, array e mais.',
    difficulty: 'beginner',
    estimatedTime: 30,
    icon: '🔤',
    color: 'neon-purple',
    prerequisites: [],
    order: 1,
    theory: {
      title: 'Tipos Básicos no TypeScript',
      content: `
TypeScript adiciona tipagem estática ao JavaScript, permitindo que você especifique o tipo de dados que uma variável pode conter.

## Tipos Primitivos

### String
Representa texto. Use aspas simples, duplas ou template literals.

### Number
Representa tanto números inteiros quanto decimais.

### Boolean
Representa valores verdadeiro ou falso.

### Array
Representa uma lista de elementos do mesmo tipo.

### Any
Desabilita a verificação de tipos (use com moderação).

### Void
Usado para funções que não retornam valor.

### Null e Undefined
Representam ausência de valor.
      `,
      highlights: [
        'TypeScript é uma extensão tipada do JavaScript',
        'Tipos ajudam a prevenir erros em tempo de desenvolvimento',
        'Você pode ser explícito ou deixar o TypeScript inferir os tipos'
      ],
      tips: [
        'Use const assertions para tipos mais específicos',
        'Prefira tipos específicos ao invés de "any"',
        'TypeScript pode inferir tipos automaticamente'
      ]
    },
    examples: [
      {
        id: 'basic-types-example-1',
        title: 'Declaração de Variáveis com Tipos',
        description: 'Veja como declarar variáveis com tipos explícitos.',
        initialCode: `// Tipos explícitos
let nome: string = "João";
let idade: number = 25;
let ativo: boolean = true;
let hobbies: string[] = ["leitura", "música"];

// Inferência de tipos
let cidade = "São Paulo"; // TypeScript infere string
let contador = 0; // TypeScript infere number

// Exibindo os valores
console.log(\`Nome: \${nome}\`);
console.log(\`Idade: \${idade}\`);
console.log(\`Ativo: \${ativo}\`);
console.log(\`Hobbies: \${hobbies.join(", ")}\`);
console.log(\`Cidade: \${cidade}\`);`,
        expectedOutput: `Nome: João
Idade: 25
Ativo: true
Hobbies: leitura, música
Cidade: São Paulo`,
        explanation: 'TypeScript permite declarar tipos explicitamente ou inferir automaticamente baseado no valor inicial.',
        difficulty: 'easy',
        editable: true
      },
      {
        id: 'basic-types-example-2',
        title: 'Arrays e Tuplas',
        description: 'Aprenda sobre diferentes formas de definir arrays.',
        initialCode: `// Arrays
let numeros: number[] = [1, 2, 3, 4, 5];
let frutas: Array<string> = ["maçã", "banana", "laranja"];

// Tuplas (arrays com tipos fixos em posições específicas)
let pessoa: [string, number] = ["Alice", 30];
let coordenadas: [number, number] = [10, 20];

// Array misto usando union types
let misto: (string | number)[] = ["texto", 42, "mais texto"];

console.log("Números:", numeros);
console.log("Frutas:", frutas);
console.log("Pessoa:", pessoa);
console.log("Coordenadas:", coordenadas);
console.log("Misto:", misto);`,
        expectedOutput: `Números: [1, 2, 3, 4, 5]
Frutas: ["maçã", "banana", "laranja"]
Pessoa: ["Alice", 30]
Coordenadas: [10, 20]
Misto: ["texto", 42, "mais texto"]`,
        explanation: 'Arrays podem ser tipados de várias formas. Tuplas permitem tipos específicos em posições definidas.',
        difficulty: 'medium',
        editable: true
      }
    ],
    quiz: {
      id: 'basic-types-quiz',
      passingScore: 70,
      questions: [
        {
          id: 'q1',
          type: 'multiple-choice',
          question: 'Qual é a forma correta de declarar um array de números?',
          options: [
            'let nums: number = [1, 2, 3];',
            'let nums: number[] = [1, 2, 3];',
            'let nums: array<number> = [1, 2, 3];',
            'let nums: [number] = [1, 2, 3];'
          ],
          correctAnswer: 1,
          explanation: 'A sintaxe correta é number[] ou Array<number>.',
          points: 10,
          difficulty: 'easy'
        },
        {
          id: 'q2',
          type: 'true-false',
          question: 'TypeScript pode inferir tipos automaticamente sem declaração explícita.',
          correctAnswer: 'true',
          explanation: 'Sim, TypeScript possui inferência de tipos baseada no valor inicial.',
          points: 10,
          difficulty: 'easy'
        },
        {
          id: 'q3',
          type: 'code-completion',
          question: 'Complete o código para criar uma tupla que aceita um nome (string) e idade (number):',
          code: 'let usuario: [_____, _____] = ["Maria", 28];',
          correctAnswer: 'string, number',
          explanation: 'Tuplas definem tipos específicos para cada posição: [string, number].',
          points: 15,
          difficulty: 'medium'
        },
        {
          id: 'q4',
          type: 'multiple-choice',
          question: 'Qual tipo você usaria para uma função que não retorna nada?',
          options: ['null', 'undefined', 'void', 'any'],
          correctAnswer: 2,
          explanation: 'O tipo "void" é usado para funções que não retornam valor.',
          points: 10,
          difficulty: 'medium'
        }
      ]
    }
  },
  {
    id: 'functions',
    title: 'Funções',
    description: 'Domine a tipagem de funções, parâmetros opcionais, overloads e arrow functions.',
    difficulty: 'beginner',
    estimatedTime: 45,
    icon: '⚡',
    color: 'neon-blue',
    prerequisites: ['basic-types'],
    order: 2,
    theory: {
      title: 'Funções no TypeScript',
      content: `
As funções são blocos fundamentais em TypeScript. Você pode tipar parâmetros, valores de retorno e usar recursos avançados.

## Tipagem de Funções

### Parâmetros Tipados
Especifique o tipo de cada parâmetro.

### Tipo de Retorno
Defina qual tipo a função deve retornar.

### Parâmetros Opcionais
Use "?" para tornar parâmetros opcionais.

### Parâmetros Padrão
Defina valores padrão para parâmetros.

### Rest Parameters
Use "..." para aceitar múltiplos argumentos.

### Function Overloads
Defina múltiplas assinaturas para uma função.
      `,
      highlights: [
        'Tipagem de parâmetros previne erros de execução',
        'Parâmetros opcionais aumentam flexibilidade',
        'Function overloads permitem múltiplas assinaturas'
      ],
      tips: [
        'Sempre tipe parâmetros de funções públicas',
        'Use union types para parâmetros flexíveis',
        'Prefira interfaces para tipos de função complexos'
      ]
    },
    examples: [
      {
        id: 'functions-example-1',
        title: 'Funções Básicas e Arrow Functions',
        description: 'Aprenda a tipar funções tradicionais e arrow functions.',
        initialCode: `// Função tradicional
function somar(a: number, b: number): number {
  return a + b;
}

// Arrow function
const multiplicar = (a: number, b: number): number => {
  return a * b;
};

// Arrow function concisa
const dividir = (a: number, b: number): number => a / b;

// Função com parâmetro opcional
function cumprimentar(nome: string, sobrenome?: string): string {
  if (sobrenome) {
    return \`Olá, \${nome} \${sobrenome}!\`;
  }
  return \`Olá, \${nome}!\`;
}

// Testando as funções
console.log("Soma:", somar(5, 3));
console.log("Multiplicação:", multiplicar(4, 7));
console.log("Divisão:", dividir(15, 3));
console.log(cumprimentar("João"));
console.log(cumprimentar("Maria", "Silva"));`,
        expectedOutput: `Soma: 8
Multiplicação: 28
Divisão: 5
Olá, João!
Olá, Maria Silva!`,
        explanation: 'Funções podem ser tipadas de várias formas, incluindo parâmetros opcionais.',
        difficulty: 'easy',
        editable: true
      },
      {
        id: 'functions-example-2',
        title: 'Parâmetros Rest e Union Types',
        description: 'Use rest parameters e union types em funções.',
        initialCode: `// Função com rest parameters
function calcularMedia(...numeros: number[]): number {
  const soma = numeros.reduce((acc, num) => acc + num, 0);
  return soma / numeros.length;
}

// Função com union types
function formatarId(id: string | number): string {
  return \`ID: \${id.toString().padStart(6, '0')}\`;
}

// Função com parâmetros padrão
function criarUsuario(
  nome: string, 
  idade: number = 18, 
  ativo: boolean = true
): object {
  return { nome, idade, ativo };
}

// Testando as funções
console.log("Média:", calcularMedia(10, 20, 30, 40));
console.log("Média vazia:", calcularMedia());
console.log(formatarId(123));
console.log(formatarId("ABC"));
console.log("Usuário:", criarUsuario("Ana"));
console.log("Usuário completo:", criarUsuario("Carlos", 25, false));`,
        expectedOutput: `Média: 25
Média vazia: NaN
ID: 000123
ID: 000ABC
Usuário: {nome: "Ana", idade: 18, ativo: true}
Usuário completo: {nome: "Carlos", idade: 25, ativo: false}`,
        explanation: 'Rest parameters e union types tornam funções mais flexíveis e reutilizáveis.',
        difficulty: 'medium',
        editable: true
      }
    ],
    quiz: {
      id: 'functions-quiz',
      passingScore: 70,
      questions: [
        {
          id: 'q1',
          type: 'multiple-choice',
          question: 'Como tornar um parâmetro opcional em TypeScript?',
          options: [
            'Usar * após o nome',
            'Usar ? após o nome',
            'Usar ! após o nome',
            'Usar & após o nome'
          ],
          correctAnswer: 1,
          explanation: 'Use "?" após o nome do parâmetro para torná-lo opcional.',
          points: 10,
          difficulty: 'easy'
        },
        {
          id: 'q2',
          type: 'code-completion',
          question: 'Complete a assinatura para uma função que aceita múltiplos números:',
          code: 'function somar(...nums: _____[]): number',
          correctAnswer: 'number',
          explanation: 'Rest parameters usam "...nome: tipo[]" para aceitar múltiplos valores.',
          points: 15,
          difficulty: 'medium'
        }
      ]
    }
  },
  {
    id: 'interfaces',
    title: 'Interfaces',
    description: 'Aprenda a criar contratos de código com interfaces, herança e propriedades opcionais.',
    difficulty: 'intermediate',
    estimatedTime: 40,
    icon: '🔗',
    color: 'neon-green',
    prerequisites: ['basic-types', 'functions'],
    order: 3,
    theory: {
      title: 'Interfaces no TypeScript',
      content: `
Interfaces definem contratos que objetos devem seguir. São fundamentais para criar código tipado e organizando.

## O que são Interfaces?

Interfaces descrevem a forma que um objeto deve ter. Especificam quais propriedades e métodos um objeto deve implementar.

## Propriedades Opcionais
Use "?" para propriedades que podem ou não existir.

## Propriedades Readonly
Use "readonly" para propriedades que não podem ser modificadas após criação.

## Herança de Interfaces
Interfaces podem herdar de outras interfaces usando "extends".

## Interfaces de Função
Descrevem a assinatura de funções.
      `,
      highlights: [
        'Interfaces criam contratos reutilizáveis',
        'Propriedades podem ser opcionais ou readonly',
        'Herança permite composição de interfaces'
      ],
      tips: [
        'Use interfaces para tipos de objetos complexos',
        'Prefira interfaces a types para objetos',
        'Organize interfaces em arquivos separados'
      ]
    },
    examples: [
      {
        id: 'interfaces-example-1',
        title: 'Interfaces Básicas',
        description: 'Aprenda a criar e usar interfaces básicas.',
        initialCode: `// Interface básica
interface Pessoa {
  nome: string;
  idade: number;
  email?: string; // Propriedade opcional
  readonly id: number; // Propriedade readonly
}

// Interface para funções
interface Calculadora {
  (a: number, b: number): number;
}

// Implementando as interfaces
const usuario: Pessoa = {
  id: 1,
  nome: "João Silva",
  idade: 30,
  email: "joao@email.com"
};

const somar: Calculadora = (x, y) => x + y;
const multiplicar: Calculadora = (x, y) => x * y;

// Função que usa interface
function exibirPessoa(pessoa: Pessoa): void {
  console.log(\`Nome: \${pessoa.nome}\`);
  console.log(\`Idade: \${pessoa.idade}\`);
  if (pessoa.email) {
    console.log(\`Email: \${pessoa.email}\`);
  }
}

exibirPessoa(usuario);
console.log("Soma:", somar(5, 3));
console.log("Multiplicação:", multiplicar(4, 7));`,
        expectedOutput: `Nome: João Silva
Idade: 30
Email: joao@email.com
Soma: 8
Multiplicação: 28`,
        explanation: 'Interfaces definem a estrutura que objetos devem seguir, incluindo propriedades opcionais.',
        difficulty: 'medium',
        editable: true
      }
    ],
    quiz: {
      id: 'interfaces-quiz',
      passingScore: 70,
      questions: [
        {
          id: 'q1',
          type: 'multiple-choice',
          question: 'Como criar uma propriedade opcional em uma interface?',
          options: [
            'propriedade*: tipo',
            'propriedade?: tipo',
            'propriedade!: tipo',
            'propriedade&: tipo'
          ],
          correctAnswer: 1,
          explanation: 'Use "?" após o nome da propriedade para torná-la opcional.',
          points: 10,
          difficulty: 'easy'
        }
      ]
    }
  }
];

export default typescriptModules;
