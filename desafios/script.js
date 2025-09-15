// Adicione os números 1, 2, 3 em uma variável chamada minhaLista e armazene os números 4, 5 e 6 separadamente em outra variável.Use o método concat() para combinar as sequências de valores em uma nova lista chamadanovaLista.Imprima novaLista no console.







let minhaLista = [1, 2, 3, 3, 3, 3, 3, 3];
let outrosNumeros = [4, 5, 6];
let novaLista = minhaLista.concat(outrosNumeros);

console.log(novaLista);
// Remova o último elemento de novaLista.Imprima novaLista após a remoção.

novaLista.pop();
console.log(novaLista);

// Utilize o algoritmo de Fisher - Yates(também conhecido como Knuth Shuffle) para embaralhar os elementos em novaLista.Pesquise e adapte o código para realizar o embaralhamento.
function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] =
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}
embaralha(novaLista);
console.log(novaLista)


// Crie uma função chamada removerDuplicatas que aceita um array como parâmetro e retorna um novo array sem elementos duplicados.Teste a função com novaLista e imprima o array resultante.
function removerDuplicatas(array) {
    return [...new Set(array)];

}
console.log(removerDuplicatas(novaLista));

// Desafios: hora da prática

//     Crie uma função que valide se um número é positivo, negativo ou zero.

function validaNumero(numero) {
    if (numero > 0) {
        return "O número é positivo!";
    } else if (numero < 0) {
        return "O número é negativo!";

    } else {
        return 'O número igual a zero';
    }
}
let testeNumero = 10;
let validacao = validaNumero(testeNumero);
console.log(validacao);

//     Implemente uma função que verifique se uma pessoa é maior de idade.

function verificarMaiorIdade(idade) {
    if (idade > 17) {
        return "Maior de Idade!";
    } else {
        return "Menor de Idade!";
    }
}
let idade = 18;
let teste = verificarMaiorIdade(idade);
console.log(teste);


//     Desenvolva uma função que valide se uma string é vazia ou não.

function stringVazia(str) {
    if (str == '' || str.trim() == '') {
        return "String vazia!!";
    } else {
        return str;
    }
}
let nome = '    ';
let nomeValido = stringVazia(nome);
console.log(nomeValido);



//     Crie uma função que determine se um ano é bissexto
function verificarAnoBissexto(ano) {
    if ((ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0)) {
        return `${ano} é bissexto`;
    } else {
        return `${ano} não é bissexto`;
    }
}

let anoAtual = 2025;
console.log(verificarAnoBissexto(anoAtual));

//     Implemente uma função que calcule a média de dois números, interrompendo a execução se algum dos números não for válido.
function calculaMedia(n1,n2) {
    let media;
    if (isNaN(n2) && n2 ==null && isNaN(n1) && n1==null) {
        alert("Os números precisam ser válidos");
    }else {
        media =(n1 +n2)/2;
    }
    console.log(`A média é: ${media}`);
}
let n1 = 10;
let n2 = 10;
calculaMedia(10,10);

//     Desenvolva uma função que receba um array como parâmetro e retorne o seu tamanho.

function tamanhoDoArray(array) {
    return array.length;
}

let listaDeCompras = ['banana','suco' ,'leite', 'pão'];
console.log(tamanhoDoArray(listaDeCompras));

//     Crie um array e utilize a função includes para verificar se um elemento específico está presente

let alfabeto = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];

console.log("Presente? "+ alfabeto.includes("r"));


//     Implemente uma função que receba um array e um elemento, e retorne se o elemento está presente no array.
function estaPresente(array, elemento) {
    for (let i = 0; i < array.length; i++) {
        if (array.includes(elemento)) {
            return `${elemento} Esta presente!`;
        }else {
             return `${elemento} Não encontrado`;
        }
        
    }
    
}

let nomes = ["Carlos", "Leticia","Eder","Julia"];
console.log(estaPresente(nomes,"Julia"));

//     Crie um array de strings e utilize includes para verificar se uma determinada string está presente.

let abc = ['a','b','c'];
console.log(abc.includes('c'));

//     Desenvolva uma função que receba um array de objetos representando estudantes de um curso e um objeto que representa um estudante procurado. Depois retorne se o objeto está presente no array.

function arrayObjetos(array, nome) {
    let encontrado = array.some(item => item.nome === nome);
    return encontrado ? "Está presente!" : "Não encontrado";
}

let estudantes = [
    {
        nome: 'Jeferson',
        idade: 21,
        notas: [10,8,7]
    },{
        nome: 'Maria',
        idade: 19,
        notas: [9,6,5]
    },{
        nome: 'Carol',
        idade: 21,
        notas: [9,4,6]
    },{
        nome: 'Pedro',
        idade: 21,
        notas: [6,9,7]
    }
];


let procurarEstudante = arrayObjetos(estudantes, 'Jeferson');
console.log(procurarEstudante);

//     Crie uma função que receba um array de números e retorne a soma dos elementos pares e o produto dos elementos ímpares.


function arrayParImpar(array) {
    let arrayPar = [];
    let arrayImpar = [];
    let produto = 1, soma = 0;
    for (let i = 0; i < array.length; i++) {
        if (array[i] % 2 == 0) {
            arrayPar.push(array[i]);
            soma += array[i];
        } else {
            arrayImpar.push(array[i]);
            produto *= array[i];
        }
    }
    console.log(arrayImpar);
    console.log('O produto dos elemento Impares é: ' + produto);

    console.log(arrayPar);
    console.log('A soma dos elemento Pares é: ' + soma);
}
let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
arrayParImpar(numeros);