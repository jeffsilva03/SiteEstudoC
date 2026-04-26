const TOPICS = [
        {
          id: "intro",
          title: "Introdução à Linguagem C",
          icon: "▶",
          content: [
            {
              t: "text",
              v: "Na linguagem C não basta o editor de texto mas precisa também de um <b>compilador</b>.",
            },
            {
              t: "text",
              v: "<b>Compilação</b> é a conversão do código-fonte em código objeto.",
            },
            {
              t: "code",
              v: `#include <stdio.h>\n// inclui a biblioteca de entrada e saída padrão\n\nint main () {\n    printf("Hello, World!\\n");\n    return 0;\n    // indica que o programa foi executado\n}`,
            },
            { t: "h", v: "Bibliotecas" },
            {
              t: "text",
              v: "Conjunto de funções pré-compiladas que podem ser utilizadas para realizar diversas tarefas:\n\n• <b>stdio.h:</b> entrada e saída padrão\n• <b>math.h:</b> funções matemáticas\n• <b>string.h:</b> manipulação de strings\n• <b>stdlib.h:</b> alocação de memória",
            },
            { t: "text", v: "Para incluir bibliotecas se utiliza a diretiva:" },
            { t: "code", v: `#include <name.h>` },
            { t: "h", v: "Função main" },
            {
              t: "text",
              v: "Ponto de entrada para qualquer programa em linguagem C.\n\nÉ o primeiro bloco de código a ser executado quando o programa é iniciado. Todas as instruções dentro dele serão executadas sequencialmente.",
            },
            { t: "h", v: "Variável e seus tipos" },
            {
              t: "text",
              v: "<b>Variável</b> = espaços de memória onde podemos armazenar valores.\n\n<b>Tipos de dados:</b> identifica o que vai ser atribuído à uma variável:\n\n• <b>int:</b> inteiro (ex: 3, 7, -193)\n• <b>float:</b> ponto flutuante (ex: 3.14)\n• <b>char:</b> caractere\n• <b>double:</b> ponto flutuante com mais precisão (ex: 3.1434324)\n• <b>bool:</b> booleano (true or false)",
            },
            { t: "text", v: "Declaração de variável:" },
            {
              t: "code",
              v: `tipo nomeDaVariavel = valor;\n\nint idade;\nfloat altura;\nchar nome;`,
            },
            {
              t: "text",
              v: "<b>Regras de criação de variáveis:</b>\n• Deve começar com letra ou sublinhado (_)\n• O nome pode conter letras, digitos e caracteres de sublinhado\n• O nome da variável é case-sensitive\n• Não pode ser uma palavra reservada (exemplo: int, float, if, while, main)\n• Nomes descritivos e significativos",
            },
            { t: "h", v: "Entrada e Saída" },
            {
              t: "text",
              v: "Formas de interação com o usuário:\n• <b>scanf:</b> função de entrada\n• <b>printf:</b> função para saída",
            },
            {
              t: "text",
              v: "<b>Inteiros:</b>\n• %d → Inteiro decimal\n• %i → Inteiro decimal\n• %u → Inteiro sem sinal (unsigned)\n• %o → Octal\n• %x → Hexadecimal (minúsculo)\n• %X → Hexadecimal (maiúsculo)",
            },
            {
              t: "text",
              v: "<b>Números Reais:</b>\n• %f → Float\n• %.2f → Float com 2 casas decimais\n• %e → Notação científica (minúsculo)\n• %g → Escolhe automaticamente entre %f e %e",
            },
            {
              t: "text",
              v: "<b>Caracteres e Strings:</b>\n• %c → Caractere\n• %s → String",
            },
            {
              t: "text",
              v: '<b>Caracteres Especiais (Escape):</b>\n• \\n → Nova linha\n• \\t → Tab\n• \\\\ → Barra invertida\n• \\" → Aspas\n• %% → Imprime %',
            },
            {
              t: "code",
              v: `printf("Meu nome é %s e tenho %d anos\\n", "Jeff", 18);`,
            },
          ],
        },
        {
          id: "condicionais",
          title: "Instruções Condicionais",
          icon: "⑂",
          content: [
            {
              t: "text",
              v: "<b>Estruturas Condicionais:</b> Permite a execução de diferentes blocos de código com base em condições.",
            },
            { t: "h", v: "If" },
            {
              t: "text",
              v: "Permite ou não que uma sequência seja executada. A expressão precisa ser 1 (true) para executar.",
            },
            {
              t: "code",
              v: `if (<expressao>) {\n    <comandos>;\n}\n\n//expressao é a condicional\n//precisa ser 1 (true) para executar`,
            },
            { t: "h", v: "If/Else" },
            { t: "text", v: "Caso if seja = 0, executa o else:" },
            {
              t: "code",
              v: `//expressão verdadeira\nif (<expressao>) {\n    <comandos>;\n}\n\n//expressão falsa\nelse {\n    <comandos>;\n}`,
            },
            { t: "h", v: "Else If" },
            {
              t: "code",
              v: `if (condicao1) {\n    // código executado se condicao1 for verdadeira\n}\nelse if (condicao2) {\n    // código executado se condicao2 for verdadeira\n}\nelse {\n    // código executado se nenhuma das condições anteriores for verdadeira\n}`,
            },
            { t: "h", v: "Switch/Case" },
            { t: "text", v: "Condicional com cases desejados:" },
            {
              t: "code",
              v: `switch (variavel) {\n    case valor1:\n        // função de código se for valor1\n        break;\n\n    case valor2:\n        // função de código se for valor2\n        break;\n\n    default:\n        // função de código se não for nenhum dos casos\n}`,
            },
            {
              t: "code",
              v: `// exemplo\nint opcao = 2;\n\nswitch (opcao) {\n    case 1:\n        printf("Você escolheu 1");\n        break;\n    case 2:\n        printf("Você escolheu 2");\n        break;\n    default:\n        printf("Opção inválida");\n}`,
            },
          ],
        },
        {
          id: "repeticao",
          title: "Estruturas de Repetição",
          icon: "↻",
          content: [
            {
              t: "text",
              v: "Estruturas de repetição permitem <b>executar um bloco de código várias vezes</b>. Elas são usadas quando queremos que o programa <b>repita uma ação automaticamente</b>.",
            },
            { t: "h", v: "For" },
            {
              t: "text",
              v: "O <b>for</b> é usado quando <b>sabemos quantas vezes o código deve repetir</b>.\nEle possui 3 partes principais:\n\n1. <b>Inicialização</b> → cria a variável de controle\n2. <b>Condição</b> → define até quando o laço executa\n3. <b>Incremento/Decremento</b> → altera o valor da variável a cada repetição",
            },
            {
              t: "code",
              v: `for (inicializacao; condicao; incremento) {\n    comandos;\n}`,
            },
            { t: "text", v: "<b>Exemplo simples:</b>" },
            {
              t: "code",
              v: `for (int idade = 1; idade <= 10; idade++){\n    printf("%d ", idade);\n}\n// Saída: 1 2 3 4 5 6 7 8 9 10`,
            },
            { t: "text", v: "<b>Exemplo com decremento:</b>" },
            {
              t: "code",
              v: `for (int i = 100; i >= 90; i--){\n    printf("%d ", i);\n}\n// Começa em 100, diminui 1, termina em 90`,
            },
            {
              t: "text",
              v: "<b>Incremento personalizado:</b> O incremento não precisa ser sempre de 1.",
            },
            {
              t: "code",
              v: `for (int i = 0; i <= 100; i = i + 10){\n    printf("%d ", i);\n}\n// Saída: 0 10 20 30 40 50 60 70 80 90 100`,
            },
            {
              t: "text",
              v: "<b>Operadores de incremento e decremento:</b>\n• ++ → soma 1\n• -- → subtrai 1",
            },
            {
              t: "text",
              v: "<b>Exemplo com string:</b> percorrendo todas as letras de um nome:",
            },
            {
              t: "code",
              v: `#include <stdio.h>\n#include <string.h>\n\nint main(){\n    char nome[15];\n    printf("Digite seu nome: ");\n    scanf("%s", nome);\n\n    for (int i = 0; i < strlen(nome); i++){\n        printf("%c\\n", nome[i]);\n    }\n}`,
            },
            { t: "h", v: "While" },
            {
              t: "text",
              v: "O <b>while</b> é usado quando <b>não sabemos exatamente quantas vezes o laço irá repetir</b>. Ele executa <b>enquanto a condição for verdadeira</b>.",
            },
            { t: "code", v: `while (condicao){\n    comandos;\n}` },
            {
              t: "code",
              v: `int n = 1;\n\nwhile (n < 10){\n    printf("valor: %d\\n", n);\n    n++;\n}\n// Saída: 1 2 3 4 5 6 7 8 9`,
            },
            { t: "h", v: "Diferença entre for e while" },
            {
              t: "text",
              v: "• <b>for</b> → quando sabemos <b>quantas repetições</b> terão\n• <b>while</b> → quando depende de <b>uma condição</b>",
            },
          ],
        },
        {
          id: "funcoes-void",
          title: "Funções Auxiliares - Void",
          icon: "λ",
          content: [
            {
              t: "text",
              v: "<b>Funções auxiliares</b> são funções criadas pelo programador para <b>dividir o programa em partes menores</b>, cada uma responsável por uma tarefa específica.",
            },
            {
              t: "text",
              v: "Em vez de colocar todo o código dentro da função main(), podemos criar <b>outras funções para executar determinadas operações</b>.\n\nIsso ajuda a:\n• organizar melhor o código\n• evitar repetição de comandos\n• facilitar manutenção\n• melhorar a legibilidade\n• reutilizar código\n\nEssa ideia é chamada de <b>modularização</b>.",
            },
            { t: "h", v: "Função main()" },
            {
              t: "text",
              v: "A função main() é a <b>função principal de um programa em C</b>.\nEla é considerada o <b>ponto de entrada do programa</b>.\n\nDentro da main() normalmente encontramos:\n• leitura de dados (scanf)\n• impressão de informações (printf)\n• estruturas de controle (if, switch, while, etc.)\n• chamadas de outras funções",
            },
            { t: "h", v: "Variáveis globais" },
            {
              t: "text",
              v: "No código existem variáveis declaradas <b>fora das funções</b>:",
            },
            { t: "code", v: `int num1, num2;\nint op;` },
            {
              t: "text",
              v: "Essas variáveis são chamadas de <b>variáveis globais</b>, porque podem ser utilizadas por <b>qualquer função do programa</b>.",
            },
            { t: "h", v: "Funções void" },
            {
              t: "text",
              v: "O <b>void</b> significa que a função <b>não retorna nenhum valor</b>.\nOu seja, ela apenas <b>executa uma ação</b>, como:\n• calcular algo\n• imprimir uma mensagem\n• executar um comando",
            },
            { t: "code", v: `void nomeDaFuncao()` },
            { t: "h", v: "Exemplo de código" },
            {
              t: "code",
              v: `#include <stdio.h>\n\nint num1, num2;\nint op;\n\nvoid adicao (){\n    printf("A adição dos números é %d", num1 + num2);\n}\n\nvoid subtracao (){\n    printf("A subtração dos números é %d", num1 - num2);\n}\n\nvoid multiplicacao (){\n    printf("A multiplicação dos números é %d", num1 * num2);\n}\n\nvoid divisao (){\n    printf("A divisão dos números é %d", num1 / num2);\n}\n\nint main (){\n    printf ("Digite o primeiro número: ");\n    scanf ("%d", &num1);\n\n    printf ("Digite o segundo número: ");\n    scanf ("%d", &num2);\n\n    printf (" Adição = 1 \\n Subtração = 2 \\n Multiplicação = 3 \\n Divisão = 4 \\n Digite a operação desejada: ");\n    scanf ("%d", &op);\n\n    switch (op) {\n        case 1: adicao(); break;\n        case 2: subtracao(); break;\n        case 3: multiplicacao(); break;\n        case 4: divisao(); break;\n        default: printf("Erro");\n    }\n}`,
            },
          ],
        },
        {
          id: "chamada",
          title: "Chamada de Função",
          icon: "⤷",
          content: [
            {
              t: "text",
              v: "<b>Puxar uma função</b> significa <b>chamar ou executar</b> uma função que foi criada anteriormente.\n\nQuando uma função é chamada, o programa:\n1. interrompe momentaneamente o fluxo atual\n2. executa o código da função\n3. depois retorna para o ponto onde a função foi chamada",
            },
            {
              t: "text",
              v: "A chamada de função é feita usando o <b>nome da função seguido de parênteses</b>.",
            },
            { t: "code", v: `nomeDaFuncao();` },
            { t: "h", v: "Chamando função sem retorno (void)" },
            {
              t: "text",
              v: "Quando uma função é declarada com <b>void</b>, significa que ela <b>não retorna nenhum valor</b>. Basta chamar a função diretamente.",
            },
            {
              t: "code",
              v: `void mensagem(){\n    printf("Olá mundo");\n}\n\n// Como chamar:\nmensagem();`,
            },
            { t: "h", v: "Chamando função com retorno" },
            {
              t: "text",
              v: "Quando uma função possui um <b>tipo de retorno</b> (int, float, char, etc.), ela <b>retorna um valor usando return</b>. Esse valor normalmente precisa ser <b>armazenado em uma variável</b> ou usado em alguma expressão.",
            },
            {
              t: "code",
              v: `int soma(int a, int b){\n    return a + b;\n}\n\n// Chamando a função:\nint resultado;\nresultado = soma(5, 3);\n// resultado = 8`,
            },
            { t: "h", v: "Chamando função diretamente no printf" },
            { t: "code", v: `printf("%d", soma(5,3));` },
            { t: "h", v: "Comparação" },
            {
              t: "text",
              v: '• <b>Função void:</b> funcao();\n• <b>Função com retorno:</b> variavel = funcao();\n• <b>Função com retorno direto no printf:</b> printf("%d", funcao());',
            },
            { t: "h", v: "Exemplo completo" },
            {
              t: "code",
              v: `#include <stdio.h>\n\nvoid mensagem(){\n    printf("Programa iniciado\\n");\n}\n\nint soma(int a, int b){\n    return a + b;\n}\n\nint main(){\n    int resultado;\n    mensagem();\n    resultado = soma(4, 6);\n    printf("Resultado: %d", resultado);\n}`,
            },
          ],
        },
        {
          id: "parametros",
          title: "Parâmetro de Função",
          icon: "⇄",
          content: [
            {
              t: "text",
              v: "<b>Parâmetros de função</b> são <b>variáveis utilizadas para receber valores quando uma função é chamada</b>.\n\nEles permitem que uma função <b>receba dados externos</b> para executar determinada tarefa.",
            },
            {
              t: "text",
              v: "Isso torna o código:\n• mais organizado\n• mais reutilizável\n• mais seguro\n• mais modular",
            },
            { t: "h", v: "Estrutura de uma função com parâmetros" },
            {
              t: "code",
              v: `tipoRetorno nomeDaFuncao(tipo parametro1, tipo parametro2){\n    // código da função\n}\n\n// Exemplo:\nint soma(int a, int b){\n    return a + b;\n}`,
            },
            {
              t: "text",
              v: "Nesse exemplo: <b>a</b> e <b>b</b> são parâmetros. Eles recebem valores quando a função é chamada.",
            },
            { t: "h", v: "Passagem de parâmetros" },
            {
              t: "text",
              v: "Quando chamamos uma função, enviamos valores chamados de <b>argumentos</b>.",
            },
            {
              t: "code",
              v: `soma(5, 3);\n// 5 → argumento para 'a'\n// 3 → argumento para 'b'`,
            },
            { t: "h", v: "Diferença entre parâmetro e argumento" },
            {
              t: "text",
              v: "• <b>Parâmetro:</b> Variável declarada na função\n• <b>Argumento:</b> Valor passado quando a função é chamada",
            },
            {
              t: "code",
              v: `int soma(int a, int b)  // a e b → parâmetros\n\nsoma(4, 2);             // 4 e 2 → argumentos`,
            },
            { t: "h", v: "Exemplo completo" },
            {
              t: "code",
              v: `#include <stdio.h>\n\nint soma(int a, int b){\n    return a + b;\n}\n\nint main(){\n    int resultado;\n    resultado = soma(10, 5);\n    printf("Resultado: %d", resultado);\n}`,
            },
          ],
        },
        {
          id: "variaveis",
          title: "Variáveis Globais e Locais",
          icon: "◈",
          content: [
            { t: "h", v: "Variáveis Globais" },
            {
              t: "text",
              v: "Variáveis <b>globais</b> são aquelas declaradas <b>fora de qualquer função</b>.\nIsso significa que elas podem ser <b>acessadas por todas as funções do programa</b>.",
            },
            {
              t: "text",
              v: "<b>Características:</b>\n• São declaradas <b>antes da função main()</b>\n• Podem ser usadas em <b>qualquer função</b>\n• Permanecem na memória durante <b>toda a execução do programa</b>",
            },
            {
              t: "code",
              v: `float n1, n2;\n// globais - podem ser usadas em qualquer função`,
            },
            { t: "h", v: "Variáveis Locais" },
            {
              t: "text",
              v: "Variáveis <b>locais</b> são aquelas declaradas <b>dentro de uma função</b>.\nElas só podem ser usadas <b>dentro da função em que foram declaradas</b>.",
            },
            {
              t: "text",
              v: "<b>Características:</b>\n• existem apenas dentro da função\n• não podem ser acessadas por outras funções\n• são criadas quando a função inicia\n• são destruídas quando a função termina",
            },
            {
              t: "code",
              v: `int main () {\n    int nome;\n    // local - só existe dentro da main()\n}`,
            },
            { t: "h", v: "Diferença entre variável global e local" },
            {
              t: "text",
              v: "• <b>Global:</b> Declarada fora das funções → usada em <b>todo o programa</b>\n• <b>Local:</b> Declarada dentro de uma função → usada <b>apenas dentro da função</b>",
            },
            { t: "h", v: "Código de exemplo" },
            {
              t: "code",
              v: `#include <stdio.h>\n\nfloat n1, n2;\n// globais\n\nint main () {\n    int nome;\n    // locais\n\n    printf ("Digite um número: ");\n    scanf ("%f", &n1);\n    printf ("Digite outro número: ");\n    scanf ("%f", &n2);\n}`,
            },
          ],
        },
        {
          id: "strings",
          title: "Strings",
          icon: "❝",
          content: [
            {
              t: "text",
              v: "Em C, uma <b>string</b> é uma <b>sequência de caracteres</b> armazenada em um <b>vetor do tipo char</b>.\nOu seja, quando temos dois ou mais caracteres juntos, formamos uma string.",
            },
            { t: "h", v: "Declarando uma string" },
            { t: "code", v: `char nome [25];` },
            {
              t: "text",
              v: "• <b>char</b> → tipo de dado caractere\n• <b>nome</b> → nome da variável\n• <b>[25]</b> → quantidade máxima de caracteres que a string pode armazenar\n\n⚠️ O último espaço do vetor é reservado para o caractere <b>\\0</b>, que indica o <b>fim da string</b>.",
            },
            { t: "h", v: "Biblioteca de strings" },
            { t: "code", v: `#include <string.h>` },
            {
              t: "text",
              v: "Funções mais utilizadas:\n• <b>strlen()</b> → retorna o tamanho da string\n• <b>strcpy()</b> → copia uma string\n• <b>strcat()</b> → concatena strings\n• <b>strcmp()</b> → compara strings",
            },
            { t: "h", v: "Função strlen" },
            {
              t: "text",
              v: "A função <b>strlen</b> é usada para descobrir o <b>tamanho de uma string</b>.\nEla conta quantos caracteres existem na string, <b>sem considerar o \\0</b>.",
            },
            {
              t: "code",
              v: `strlen(nome_da_string)\n\n// Exemplo:\nstrlen("Maria") → 5`,
            },
            { t: "h", v: "Código de exemplo" },
            {
              t: "code",
              v: `#include<stdio.h>\n#include<string.h>\n\nint main (){\n    char nome [10];\n    int tamanho;\n\n    printf ("Digite seu nome \\n" );\n    scanf ("%s", &nome);\n\n    tamanho = strlen (nome);\n    printf ("Seu nome é %s e possui %d letras", nome, tamanho);\n\n    return 0;\n}`,
            },
          ],
        },
        {
          id: "ponteiros",
          title: "Ponteiros e Arrays",
          icon: "→",
          content: [
            { t: "h", v: "Ponteiros em C" },
            {
              t: "text",
              v: 'Um <b>ponteiro</b> é uma variável que <b>armazena o endereço de memória</b> de outra variável.\nOu seja, em vez de guardar um valor diretamente, ele "aponta" para onde esse valor está armazenado.',
            },
            { t: "h", v: "Declaração de Ponteiro" },
            { t: "code", v: `int *ptr;` },
            {
              t: "text",
              v: "• <b>int</b> → tipo de dado que o ponteiro aponta\n• <b>*</b> → indica que é um ponteiro\n• <b>ptr</b> → nome da variável",
            },
            { t: "h", v: "Operadores Importantes" },
            {
              t: "text",
              v: '• <b>&</b> → "endereço de"\n• <b>*</b> → "valor apontado" (desreferência)',
            },
            { t: "h", v: "Exemplo Completo" },
            {
              t: "code",
              v: `#include <stdio.h>\n\nint main () {\n    int x = 10;\n    int *ptr = &x;\n\n    printf("Valor de x: %d\\n", x);\n    printf("Endereço de x: %p\\n", &x);\n    printf("Valor armazenado em ptr (endereço): %p\\n", ptr);\n    printf("Valor apontado por ptr: %d\\n", *ptr);\n\n    return 0;\n}`,
            },
            {
              t: "text",
              v: "• x = 10 → variável normal\n• &x → endereço de memória de x\n• ptr = &x → ponteiro passa a apontar para x\n• *ptr → acessa o valor armazenado em x\n\n<b>Resumindo:</b>\n• <b>ptr</b> → guarda o endereço\n• <b>*ptr</b> → acessa o valor naquele endereço",
            },
            {
              t: "text",
              v: "⚠️ <b>Observações Importantes:</b>\n• Ponteiros devem sempre apontar para um tipo compatível\n• Nunca use ponteiros não inicializados (pode causar erro grave)\n• Use <b>%p</b> no printf para imprimir endereços",
            },
            { t: "h", v: "Arrays em C" },
            {
              t: "text",
              v: "Um <b>array</b> é uma variável que armazena <b>vários valores do mesmo tipo</b> em sequência na memória.\nUm array é como uma lista de valores organizados em posições (índices).",
            },
            {
              t: "code",
              v: `int numeros[3] = {10, 20, 30};\n\nprintf("%d\\n", numeros[0]); // 10\nprintf("%d\\n", numeros[1]); // 20\nprintf("%d\\n", numeros[2]); // 30`,
            },
            {
              t: "text",
              v: "📌 <b>Importante:</b> O índice sempre começa em <b>0</b>.",
            },
            { t: "h", v: "Relação entre Array e Ponteiro" },
            {
              t: "code",
              v: `int numeros[3] = {10, 20, 30};\nint *ptr = numeros;\n\n// numeros já representa o endereço do primeiro elemento\n// ptr passa a apontar para o início do array\n\nprintf("%d\\n", *ptr);       // 10\nprintf("%d\\n", *(ptr + 1)); // 20\nprintf("%d\\n", *(ptr + 2)); // 30`,
            },
            {
              t: "text",
              v: "• <b>Array</b> → guarda vários valores\n• <b>Ponteiro</b> → aponta para onde esses valores estão na memória\n\nJuntos, eles são muito usados para manipular dados de forma eficiente.",
            },
          ],
        },
      ];

      const QUIZZES = [
        {
          id: "q1",
          topic: "intro",
          title: "Prova: Introdução",
          questions: [
            {
              q: "Qual biblioteca é usada para entrada e saída padrão em C?",
              o: ["stdlib.h", "stdio.h", "string.h", "math.h"],
              a: 1,
            },
            {
              q: "Qual o especificador de formato para imprimir um número inteiro?",
              o: ["%f", "%s", "%d", "%c"],
              a: 2,
            },
            {
              q: "O que o \\n faz dentro de um printf?",
              o: [
                "Imprime uma barra",
                "Cria uma nova linha",
                "Imprime a letra n",
                "Cria um tab",
              ],
              a: 1,
            },
            {
              q: "Qual tipo de dado armazena números com casas decimais?",
              o: ["int", "char", "float", "bool"],
              a: 2,
            },
            {
              q: "Como se declara uma variável inteira chamada 'idade'?",
              o: ["float idade;", "int idade;", "char idade;", "var idade;"],
              a: 1,
            },
            {
              q: "O que a função scanf faz?",
              o: [
                "Imprime dados na tela",
                "Lê dados do usuário",
                "Calcula expressões",
                "Declara variáveis",
              ],
              a: 1,
            },
            {
              q: "Qual caractere especial imprime o símbolo %?",
              o: ["\\%", "%%", "//%", "\\\\%"],
              a: 1,
            },
            {
              q: "O que o return 0 indica na função main?",
              o: [
                "Erro no programa",
                "Programa executado com sucesso",
                "Loop infinito",
                "Variável nula",
              ],
              a: 1,
            },
          ],
        },
        {
          id: "q2",
          topic: "condicionais",
          title: "Prova: Condicionais",
          questions: [
            {
              q: "O que acontece se a expressão do if for 0 (false)?",
              o: [
                "Executa o if",
                "Executa o else (se houver)",
                "Dá erro",
                "Reinicia o programa",
              ],
              a: 1,
            },
            {
              q: "Para que serve o break no switch/case?",
              o: [
                "Encerrar o programa",
                "Sair do case atual",
                "Criar uma pausa",
                "Voltar ao início",
              ],
              a: 1,
            },
            {
              q: "O que o default faz no switch?",
              o: [
                "Define o case padrão quando nenhum case é verdadeiro",
                "Declara uma variável",
                "Inicia o switch",
                "Repete o último case",
              ],
              a: 0,
            },
            {
              q: "Qual a sintaxe correta do else if?",
              o: [
                "elseif (cond) {}",
                "else if (cond) {}",
                "elif (cond) {}",
                "otherwise (cond) {}",
              ],
              a: 1,
            },
            {
              q: "É possível ter múltiplos else if seguidos?",
              o: ["Sim", "Não", "Apenas dois", "Apenas com switch"],
              a: 0,
            },
            {
              q: "O switch/case funciona com qual tipo de variável?",
              o: [
                "Apenas float",
                "Apenas strings",
                "Inteiros e caracteres",
                "Qualquer tipo",
              ],
              a: 2,
            },
          ],
        },
        {
          id: "q3",
          topic: "repeticao",
          title: "Prova: Repetição",
          questions: [
            {
              q: "Quando devemos usar o for?",
              o: [
                "Quando não sabemos quantas vezes repetir",
                "Quando sabemos quantas vezes repetir",
                "Nunca",
                "Apenas para strings",
              ],
              a: 1,
            },
            {
              q: "O que i++ faz?",
              o: [
                "Subtrai 1 de i",
                "Soma 1 a i",
                "Multiplica i por 2",
                "Divide i por 2",
              ],
              a: 1,
            },
            {
              q: "Quais são as 3 partes do for?",
              o: [
                "Entrada, saída, retorno",
                "Inicialização, condição, incremento",
                "If, else, switch",
                "Int, float, char",
              ],
              a: 1,
            },
            {
              q: "Quando o while para de executar?",
              o: [
                "Quando a condição é verdadeira",
                "Quando a condição é falsa",
                "Nunca",
                "Após 10 repetições",
              ],
              a: 1,
            },
            {
              q: "O que strlen(nome) retorna?",
              o: [
                "O endereço da string",
                "O tamanho da string",
                "A primeira letra",
                "O tipo da variável",
              ],
              a: 1,
            },
            {
              q: "Qual a saída de: for(int i=0; i<=100; i=i+10) ?",
              o: [
                "0 a 100 de 1 em 1",
                "0 10 20 30 ... 100",
                "10 20 30 ... 100",
                "Erro de compilação",
              ],
              a: 1,
            },
          ],
        },
        {
          id: "q4",
          topic: "funcoes-void",
          title: "Prova: Funções Void",
          questions: [
            {
              q: "O que significa void em uma função?",
              o: [
                "Retorna int",
                "Não retorna nenhum valor",
                "Retorna float",
                "É a função principal",
              ],
              a: 1,
            },
            {
              q: "O que é modularização?",
              o: [
                "Usar apenas a main()",
                "Dividir o programa em partes menores",
                "Usar variáveis globais",
                "Compilar o código",
              ],
              a: 1,
            },
            {
              q: "Como chamar uma função void chamada 'exibir'?",
              o: [
                "int exibir();",
                "exibir();",
                "return exibir();",
                "void exibir;",
              ],
              a: 1,
            },
            {
              q: "Onde variáveis globais são declaradas?",
              o: [
                "Dentro da main()",
                "Dentro de qualquer função",
                "Fora de qualquer função",
                "Dentro do printf",
              ],
              a: 2,
            },
            {
              q: "O que a função main() representa?",
              o: [
                "Uma função auxiliar",
                "O ponto de entrada do programa",
                "Uma variável global",
                "Um loop",
              ],
              a: 1,
            },
            {
              q: "Funções void podem usar printf?",
              o: ["Sim", "Não", "Apenas com return", "Apenas na main"],
              a: 0,
            },
          ],
        },
        {
          id: "q5",
          topic: "strings",
          title: "Prova: Strings",
          questions: [
            {
              q: "O que é uma string em C?",
              o: [
                "Um número inteiro",
                "Um vetor de caracteres (char)",
                "Uma função",
                "Um ponteiro",
              ],
              a: 1,
            },
            {
              q: "Qual caractere marca o fim de uma string?",
              o: ["\\n", "\\t", "\\0", "\\r"],
              a: 2,
            },
            {
              q: "Qual biblioteca é necessária para usar strlen()?",
              o: ["stdio.h", "stdlib.h", "string.h", "math.h"],
              a: 2,
            },
            {
              q: 'O que strlen("Jeff") retorna?',
              o: ["3", "4", "5", "6"],
              a: 1,
            },
            {
              q: "Qual função copia uma string para outra?",
              o: ["strcat()", "strcmp()", "strcpy()", "strlen()"],
              a: 2,
            },
            {
              q: "char nome[10] pode armazenar quantos caracteres úteis?",
              o: ["10", "9", "8", "11"],
              a: 1,
            },
          ],
        },
        {
          id: "q6",
          topic: "ponteiros",
          title: "Prova: Ponteiros e Arrays",
          questions: [
            {
              q: "O que um ponteiro armazena?",
              o: [
                "Um valor inteiro",
                "O endereço de memória de outra variável",
                "Uma string",
                "Um array",
              ],
              a: 1,
            },
            {
              q: "O que o operador & faz?",
              o: [
                "Retorna o valor apontado",
                "Retorna o endereço de memória",
                "Declara um ponteiro",
                "Multiplica valores",
              ],
              a: 1,
            },
            {
              q: "O que *ptr faz quando ptr é um ponteiro?",
              o: [
                "Mostra o endereço",
                "Acessa o valor apontado",
                "Declara um ponteiro",
                "Cria um array",
              ],
              a: 1,
            },
            {
              q: "Qual o especificador para imprimir endereços?",
              o: ["%d", "%s", "%p", "%f"],
              a: 2,
            },
            {
              q: "Em int numeros[3], qual o índice do primeiro elemento?",
              o: ["1", "0", "3", "-1"],
              a: 1,
            },
            {
              q: "O que acontece se usar um ponteiro não inicializado?",
              o: [
                "Funciona normal",
                "Pode causar erro grave",
                "Retorna 0",
                "Cria um array",
              ],
              a: 1,
            },
          ],
        },
      ];

      const CHALLENGES = [
        {
          id: "c1",
          title: "Hello World",
          diff: "Fácil",
          desc: 'Escreva um programa em C que imprima "Hello, World!" na tela.',
          hint: "Use printf() com a string desejada.",
          sol: `#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}`,
        },
        {
          id: "c2",
          title: "Soma de Dois Números",
          diff: "Fácil",
          desc: "Crie um programa que declare duas variáveis inteiras com valores 10 e 20, calcule a soma e imprima o resultado.",
          hint: "Declare int a = 10, b = 20; e use printf com %d.",
          sol: `#include <stdio.h>\n\nint main() {\n    int a = 10, b = 20;\n    int soma = a + b;\n    printf("Soma: %d\\n", soma);\n    return 0;\n}`,
        },
        {
          id: "c3",
          title: "Par ou Ímpar",
          diff: "Fácil",
          desc: "Escreva um programa que verifica se o número 7 é par ou ímpar usando if/else.",
          hint: "Use o operador módulo (%) para verificar se o resto da divisão por 2 é 0.",
          sol: `#include <stdio.h>\n\nint main() {\n    int num = 7;\n    if (num % 2 == 0) {\n        printf("%d é par\\n", num);\n    } else {\n        printf("%d é ímpar\\n", num);\n    }\n    return 0;\n}`,
        },
        {
          id: "c4",
          title: "Tabuada com For",
          diff: "Médio",
          desc: "Crie um programa que imprime a tabuada do 5 (de 1 a 10) usando for.",
          hint: "Use for de 1 a 10, multiplicando 5 por i a cada iteração.",
          sol: `#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 10; i++) {\n        printf("5 x %d = %d\\n", i, 5 * i);\n    }\n    return 0;\n}`,
        },
        {
          id: "c5",
          title: "Função de Soma",
          diff: "Médio",
          desc: "Crie uma função chamada 'soma' que recebe dois inteiros e retorna a soma. Na main, chame com 15 e 25 e imprima.",
          hint: "Declare: int soma(int a, int b) { return a + b; }",
          sol: `#include <stdio.h>\n\nint soma(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    int resultado = soma(15, 25);\n    printf("Resultado: %d\\n", resultado);\n    return 0;\n}`,
        },
        {
          id: "c6",
          title: "Contagem Regressiva",
          diff: "Médio",
          desc: "Use while para criar uma contagem regressiva de 10 até 1, imprimindo cada número.",
          hint: "Declare int n = 10; e decremente dentro do while.",
          sol: `#include <stdio.h>\n\nint main() {\n    int n = 10;\n    while (n >= 1) {\n        printf("%d\\n", n);\n        n--;\n    }\n    return 0;\n}`,
        },
        {
          id: "c7",
          title: "Tamanho de String",
          diff: "Médio",
          desc: 'Crie um programa que declara uma string "Programacao" e imprime quantas letras ela possui usando strlen.',
          hint: "Inclua string.h e use strlen().",
          sol: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char palavra[] = "Programacao";\n    int tam = strlen(palavra);\n    printf("A palavra tem %d letras\\n", tam);\n    return 0;\n}`,
        },
        {
          id: "c8",
          title: "Ponteiro Básico",
          diff: "Difícil",
          desc: "Declare uma variável inteira x = 42. Crie um ponteiro que aponte para x. Imprima o valor de x usando o ponteiro (*ptr).",
          hint: 'Use int *ptr = &x; e depois printf("%d", *ptr);',
          sol: `#include <stdio.h>\n\nint main() {\n    int x = 42;\n    int *ptr = &x;\n    printf("Valor via ponteiro: %d\\n", *ptr);\n    return 0;\n}`,
        },
        {
          id: "c9",
          title: "Calculadora com Switch",
          diff: "Difícil",
          desc: "Crie uma mini calculadora usando switch/case. Declare a=20, b=4, op=3. Cases: 1=adição, 2=subtração, 3=multiplicação, 4=divisão.",
          hint: "Use switch(op) com cases de 1 a 4.",
          sol: `#include <stdio.h>\n\nint main() {\n    int a = 20, b = 4, op = 3;\n    switch(op) {\n        case 1: printf("Resultado: %d\\n", a + b); break;\n        case 2: printf("Resultado: %d\\n", a - b); break;\n        case 3: printf("Resultado: %d\\n", a * b); break;\n        case 4: printf("Resultado: %d\\n", a / b); break;\n        default: printf("Operação inválida\\n");\n    }\n    return 0;\n}`,
        },
        {
          id: "c10",
          title: "Array e Loop",
          diff: "Difícil",
          desc: "Declare um array {2, 4, 6, 8, 10}. Use um for para percorrer e imprimir cada elemento.",
          hint: "Use int nums[5] = {2,4,6,8,10}; e for de 0 a 4.",
          sol: `#include <stdio.h>\n\nint main() {\n    int nums[5] = {2, 4, 6, 8, 10};\n    for (int i = 0; i < 5; i++) {\n        printf("nums[%d] = %d\\n", i, nums[i]);\n    }\n    return 0;\n}`,
        },
      ];

      let state = {
        section: "home",
        topicId: null,
        quizId: null,
        challengeId: null,
        quizAnswers: {},
        quizSubmitted: false,
        showHint: false,
        showSolution: false,
        sidebarOpen: true,
      };
      const bootMsgs = [
        "Inicializando sistema...",
        "Carregando módulos de Linguagem C...",
        "Compilando conteúdo de 9 módulos...",
        "Gerando questionários...",
        "Preparando desafios de código...",
        "Sistema pronto. Bem-vindo(a)!",
      ];

      let bootIdx = 0;
      function bootStep() {
        if (bootIdx < bootMsgs.length) {
          const el = document.getElementById("boot-lines");
          const div = document.createElement("div");
          div.className =
            "boot-line" + (bootIdx === bootMsgs.length - 1 ? " done" : "");
          div.style.animationDelay = "0s";
          div.innerHTML = `<span>>></span> ${bootMsgs[bootIdx]}`;
          el.appendChild(div);
          document.getElementById("boot-fill").style.width =
            ((bootIdx + 1) / bootMsgs.length) * 100 + "%";
          bootIdx++;
          setTimeout(bootStep, 280);
        } else {
          setTimeout(() => {
            document.getElementById("boot").classList.add("hidden");
            document.getElementById("app").style.display = "flex";
            render();
          }, 500);
        }
      }
      window.onload = () => {
        bootStep();
        startClock();
      };

      function startClock() {
        const update = () => {
          const el = document.getElementById("clock");
          if (el) el.textContent = new Date().toLocaleTimeString("pt-BR");
        };
        update();
        setInterval(update, 1000);
      }

      function navigate(section, extra = {}) {
        state = {
          ...state,
          section,
          topicId: null,
          quizId: null,
          challengeId: null,
          quizAnswers: {},
          quizSubmitted: false,
          showHint: false,
          showSolution: false,
          ...extra,
        };
        render();
        document.getElementById("content-area").scrollTop = 0;
      }

      function toggleSidebar() {
        state.sidebarOpen = !state.sidebarOpen;
        const sb = document.getElementById("sidebar");
        sb.classList.toggle("collapsed", !state.sidebarOpen);
        document.getElementById("sidebar-toggle").textContent =
          state.sidebarOpen ? "◁" : "▷";
        const footer = document.getElementById("sidebar-footer");
        footer.style.display = state.sidebarOpen ? "" : "none";
        document
          .querySelectorAll(".nav-label")
          .forEach(
            (el) => (el.style.display = state.sidebarOpen ? "" : "none"),
          );
      }

      function codeBlockHTML(code) {
        const escaped = code
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
        return `<div class="code-block"><div class="code-dots"><span style="background:#ff5f57"></span><span style="background:#ffbd2e"></span><span style="background:#28c840"></span></div><pre>${escaped}</pre></div>`;
      }

      function formatContent(blocks) {
        return blocks
          .map((b) => {
            if (b.t === "h") return `<div class="c-heading">// ${b.v}</div>`;
            if (b.t === "code") return codeBlockHTML(b.v);
            const html = b.v.replace(/\n/g, "<br>");
            return `<div class="c-text">${html}</div>`;
          })
          .join("");
      }

      function diffColor(d) {
        return d === "Fácil"
          ? "var(--grn)"
          : d === "Médio"
            ? "var(--ylw)"
            : "var(--red)";
      }

      function render() {
        // Nav
        const navItems = [
          { id: "home", label: "~/home", icon: "⌂" },
          { id: "content", label: "~/conteúdo", icon: "📂" },
          { id: "quizzes", label: "~/provas", icon: "✎" },
          { id: "challenges", label: "~/código", icon: "⟩_" },
        ];
        document.getElementById("nav-buttons").innerHTML = navItems
          .map(
            (n) =>
              `<button class="nav-btn ${state.section === n.id ? "active" : ""}" onclick="navigate('${n.id}')">
      <span style="margin-right:${state.sidebarOpen ? 8 : 0}px">${n.icon}</span>
      <span class="nav-label" style="display:${state.sidebarOpen ? "" : "none"}">${n.label}</span>
    </button>`,
          )
          .join("");

        // Breadcrumb
        let bc = `<span style="color:var(--grn)">~</span> / <span class="seg">${state.section}</span>`;
        if (state.topicId)
          bc += ` / <span class="seg2">${state.topicId}</span>`;
        if (state.quizId) bc += ` / <span class="seg2">${state.quizId}</span>`;
        if (state.challengeId)
          bc += ` / <span class="seg2">${state.challengeId}</span>`;
        bc += ` <span class="cursor">█</span>`;
        document.getElementById("breadcrumb").innerHTML = bc;

        // Page
        const pg = document.getElementById("page-content");

        if (state.topicId) {
          const topic = TOPICS.find((t) => t.id === state.topicId);
          pg.innerHTML = `
      <div class="page-header">
        <button class="back-btn" onclick="navigate('content')">← voltar</button>
        <div class="page-title">${topic.icon} ${topic.title}</div>
      </div>
      ${formatContent(topic.content)}
    `;
          return;
        }

        if (state.quizId) {
          renderQuiz();
          return;
        }
        if (state.challengeId) {
          renderChallenge();
          return;
        }

        switch (state.section) {
          case "home":
            renderHome();
            break;
          case "content":
            renderContentList();
            break;
          case "quizzes":
            renderQuizList();
            break;
          case "challenges":
            renderChallengeList();
            break;
        }
      }

      function renderHome() {
        const totalQ = QUIZZES.reduce((s, q) => s + q.questions.length, 0);
        document.getElementById("page-content").innerHTML = `
    <div class="section-title">C_STUDY</div>
    <div class="section-sub">Plataforma de estudo — Linguagem C</div>
    <div class="stat-grid">
      <div class="stat-card" style="border-left:3px solid var(--cyn)"><div class="stat-val" style="color:var(--cyn)">${TOPICS.length}</div><div class="stat-lbl">Módulos</div></div>
      <div class="stat-card" style="border-left:3px solid var(--ylw)"><div class="stat-val" style="color:var(--ylw)">${QUIZZES.length}</div><div class="stat-lbl">Provas</div></div>
      <div class="stat-card" style="border-left:3px solid var(--grn)"><div class="stat-val" style="color:var(--grn)">${CHALLENGES.length}</div><div class="stat-lbl">Desafios</div></div>
      <div class="stat-card" style="border-left:3px solid var(--mag)"><div class="stat-val" style="color:var(--mag)">${totalQ}</div><div class="stat-lbl">Questões</div></div>
    </div>
    <div style="color:var(--ylw);font-size:14px;font-weight:700;margin-bottom:12px">// Tópicos disponíveis</div>
    ${TOPICS.map(
      (t, i) => `
      <button class="list-btn" onclick="navigate('content',{topicId:'${t.id}'})">
        <span class="icon">${t.icon}</span>
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        <span class="name">${t.title}</span>
      </button>
    `,
    ).join("")}
  `;
      }

      function renderContentList() {
        document.getElementById("page-content").innerHTML = `
    <div class="page-title" style="margin-bottom:16px">📂 Selecione um módulo</div>
    ${TOPICS.map(
      (t) => `
      <button class="list-btn" onclick="navigate('content',{topicId:'${t.id}'})">
        <span class="icon">${t.icon}</span>
        <div><div class="name">${t.title}</div><div class="desc">${t.content.length} blocos de conteúdo</div></div>
      </button>
    `,
    ).join("")}
  `;
      }

      function renderQuizList() {
        document.getElementById("page-content").innerHTML = `
    <div class="page-title" style="margin-bottom:16px">✎ Provas disponíveis</div>
    ${QUIZZES.map(
      (q) => `
      <button class="list-btn" onclick="navigate('quizzes',{quizId:'${q.id}'})">
        <span class="icon" style="color:var(--ylw)">✎</span>
        <div><div class="name">${q.title}</div><div class="desc">${q.questions.length} questões</div></div>
        <span class="arrow">→</span>
      </button>
    `,
    ).join("")}
  `;
      }

      function renderChallengeList() {
        document.getElementById("page-content").innerHTML = `
    <div class="page-title" style="margin-bottom:16px">⟩_ Desafios de Código</div>
    ${CHALLENGES.map(
      (ch) => `
      <button class="list-btn" onclick="navigate('challenges',{challengeId:'${ch.id}'})">
        <span class="icon">⟩_</span>
        <div><div class="name">${ch.title}</div><div class="desc">${ch.desc.slice(0, 55)}...</div></div>
        <span class="diff-badge" style="color:${diffColor(ch.diff)};border:1px solid ${diffColor(ch.diff)}">${ch.diff}</span>
      </button>
    `,
    ).join("")}
  `;
      }

      function selectAnswer(qi, oi) {
        if (state.quizSubmitted) return;
        state.quizAnswers[qi] = oi;
        renderQuiz();
      }

      function submitQuiz() {
        const quiz = QUIZZES.find((q) => q.id === state.quizId);
        if (Object.keys(state.quizAnswers).length < quiz.questions.length)
          return;
        state.quizSubmitted = true;
        renderQuiz();
      }

      function retryQuiz() {
        state.quizAnswers = {};
        state.quizSubmitted = false;
        renderQuiz();
        document.getElementById("content-area").scrollTop = 0;
      }

      function renderQuiz() {
        const quiz = QUIZZES.find((q) => q.id === state.quizId);
        const ans = state.quizAnswers;
        const sub = state.quizSubmitted;
        const total = quiz.questions.length;
        const answered = Object.keys(ans).length;
        let score = 0;
        if (sub)
          quiz.questions.forEach((q, i) => {
            if (ans[i] === q.a) score++;
          });

        let html = `
    <div class="page-header">
      <button class="back-btn" onclick="navigate('quizzes')">← voltar</button>
      <div class="page-title">${quiz.title}</div>
    </div>
  `;

        quiz.questions.forEach((q, qi) => {
          const isCorrect = sub && ans[qi] === q.a;
          const isWrong = sub && ans[qi] !== undefined && ans[qi] !== q.a;
          html += `<div class="q-card ${sub ? (isCorrect ? "correct" : isWrong ? "wrong" : "") : ""}">
      <div class="q-num">Questão ${qi + 1}/${total}</div>
      <div class="q-text">${q.q}</div>
      <div class="q-opts">
        ${q.o
          .map((opt, oi) => {
            const sel = ans[qi] === oi;
            const showOk = sub && oi === q.a;
            let cls = "q-opt";
            if (sub) cls += " locked";
            if (showOk) cls += " correct-opt";
            else if (sel && isWrong) cls += " wrong-opt";
            else if (sel) cls += " selected";
            return `<button class="${cls}" onclick="selectAnswer(${qi},${oi})"><span class="letter">${String.fromCharCode(65 + oi)})</span>${opt}</button>`;
          })
          .join("")}
      </div>
    </div>`;
        });

        if (!sub) {
          const ready = answered >= total;
          html += `<button class="submit-btn ${ready ? "ready" : "disabled"}" onclick="submitQuiz()">${ready ? "Enviar Respostas" : `Responda todas (${answered}/${total})`}</button>`;
        } else {
          const col =
            score === total
              ? "var(--grn)"
              : score >= total / 2
                ? "var(--ylw)"
                : "var(--red)";
          const bg =
            score === total
              ? "rgba(40,200,64,0.1)"
              : score >= total / 2
                ? "rgba(255,189,46,0.1)"
                : "rgba(255,95,87,0.1)";
          const msg =
            score === total
              ? "Perfeito! Mandou bem!"
              : score >= total / 2
                ? "Bom, mas revise os erros."
                : "Precisa estudar mais. Tente novamente!";
          html += `<div class="result-box" style="background:${bg};border:1px solid ${col}">
      <div class="result-score" style="color:${col}">${score}/${total}</div>
      <div class="result-msg">${msg}</div>
      <button class="retry-btn" onclick="retryQuiz()">Tentar novamente</button>
    </div>`;
        }

        document.getElementById("page-content").innerHTML = html;
      }

      function toggleHint() {
        state.showHint = !state.showHint;
        renderChallenge();
      }
      function toggleSolution() {
        state.showSolution = !state.showSolution;
        renderChallenge();
      }
      function clearEditor() {
        const el = document.getElementById("code-editor");
        if (el) el.value = "";
      }

      function renderChallenge() {
        const ch = CHALLENGES.find((c) => c.id === state.challengeId);
        const dc = diffColor(ch.diff);

        let html = `
    <div class="page-header">
      <button class="back-btn" onclick="navigate('challenges')">← voltar</button>
      <div class="page-title">${ch.title}</div>
      <span class="diff-badge" style="color:${dc};border:1px solid ${dc}">${ch.diff}</span>
    </div>
    <div style="color:var(--text);font-size:14px;line-height:1.7;margin-bottom:20px;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:16px">
      ${ch.desc}
    </div>
    <div style="color:var(--dim);font-size:12px;margin-bottom:6px">// Escreva seu código aqui:</div>
    <textarea id="code-editor" placeholder="// digite seu código C aqui..." spellcheck="false"></textarea>
    <div class="ch-btns">
      <button class="ch-btn" style="border:1px solid var(--ylw);color:var(--ylw)" onclick="toggleHint()">${state.showHint ? "Esconder dica" : "Ver dica"}</button>
      <button class="ch-btn" style="border:1px solid var(--cyn);color:var(--cyn)" onclick="toggleSolution()">${state.showSolution ? "Esconder solução" : "Ver solução"}</button>
      <button class="ch-btn" style="border:1px solid var(--red);color:var(--red)" onclick="clearEditor()">Limpar</button>
    </div>
  `;

        if (state.showHint) {
          html += `<div class="hint-box">💡 ${ch.hint}</div>`;
        }
        if (state.showSolution) {
          html += `<div class="sol-label">// Solução:</div>${codeBlockHTML(ch.sol)}`;
        }

        // Save editor content before re-render
        const oldEditor = document.getElementById("code-editor");
        const savedCode = oldEditor ? oldEditor.value : "";

        document.getElementById("page-content").innerHTML = html;

        // Restore editor content
        const newEditor = document.getElementById("code-editor");
        if (newEditor && savedCode) newEditor.value = savedCode;

        // Tab support
        if (newEditor) {
          newEditor.addEventListener("keydown", function (e) {
            if (e.key === "Tab") {
              e.preventDefault();
              const s = this.selectionStart;
              const end = this.selectionEnd;
              this.value =
                this.value.substring(0, s) + "    " + this.value.substring(end);
              this.selectionStart = this.selectionEnd = s + 4;
            }
          });
        }
      }