// // // // // Métodos
// // // // const animal = {
// // // //     nome: "Murphy",
// // // //     miar: function() {
// // // //         console.log("miau");
// // // //     }
// // // // }

// // // // console.log(animal.nome);

// // // // animal.miar();

// // // // // Aprofundando os Métodos
// // // // const pessoa = {
// // // //     nome: "Eric",
// // // //     getNome: function() {
// // // //         return this.nome;
// // // //     },

// // // //     setNome: function(novoNome) {
// // // //         this.nome = novoNome
// // // //     }
// // // // }

// // // // console.log(pessoa.nome);
// // // // console.log(pessoa.getNome());

// // // // pessoa.setNome("Matheus");
// // // // console.log(pessoa.getNome());

// // // // // Prototype
// // // // const text = "asd"

// // // // console.log(Object.getPrototypeOf(text));

// // // // const bool = true

// // // // console.log(Object.getPrototypeOf(bool));

// // // // const arr = []

// // // // console.log(arr.length);

// // // // console.log(Object.getPrototypeOf(arr));

// // // // // Mais sobre Prototype 
// // // // const myObject = {
// // // //     a: "b"
// // // // }

// // // // console.log(Object.getPrototypeOf(myObject));

// // // // console.log(Object.getPrototypeOf(myObject) === Object.prototype);

// // // // const mySecondObject = Object.create(myObject);

// // // // console.log(mySecondObject);

// // // // console.log(mySecondObject.a);

// // // // console.log(Object.getPrototypeOf(mySecondObject) === myObject);

// // // // // Classes Básicas 
// // // const cachorro = {
// // //     raca: null,
// // //     patas: 4
// // // }

// // // const pastorAlemao = Object.create(cachorro);

// // // pastorAlemao.raca = "Pastor Alemão";

// // // console.log(pastorAlemao);

// // // console.log(pastorAlemao.patas);

// // // const bulldog = Object.create(cachorro);

// // // bulldog.raca = "Bulldog";

// // // console.log(bulldog);

// // // // Funções como classe 
// // // function criarCachorro(nome, raca) {
// // //     const cachorro = Object.create({})

// // //     cachorro.nome = nome
// // //     cachorro.raca = raca
    
// // //     return cachorro;
// // // }

// // // const bob = criarCachorro("Bob", "Vira-lata");

// // // console.log(bob);

// // // const jack = criarCachorro("Jack", "Border Collie");

// // // console.log(jack);

// // // console.log(Object.getPrototypeOf(jack));

// // // // Funções construtoras 
// // function Cachorro(nome, raca) {
// //     this.nome = nome
// //     this.raca = raca
// // }

// // const husky = new Cachorro("Ozzy", "Husky")

// // console.log(husky);

// // // Métodos em funções construtoras
// // Cachorro.prototype.uivar = function() {
// //     console.log("AUUUUUUU!!");
// // }

// // husky.uivar;

// // Classes ES6
// class CachorroClasse {
//     constructor(nome, raca) {
//         this.nome = nome;
//         this.raca = raca;
//     }
// }

// const bessie = new CachorroClasse("Bessie", "Labrador");

// console.log(bessie);

// console.log(Object.getPrototypeOf(bessie));

// // Mais sobre classes
// class Caminhao {
//     constructor(eixos, cor) {
//         this.eixos = eixos;
//         this.cor = cor;
//     }

//     descreverCaminhao() {
//         console.log(`Este caminhão tem ${this.eixos} eixos e é da cor ${this.cor}`);
//     }
// }

// const volvo = new Caminhao(6, "Azul");

// console.log(volvo);

// volvo.descreverCaminhao();

// const iveco = new Caminhao(4, "Preta");

// console.log(iveco);

// iveco.descreverCaminhao();

// // Override
// class Humano {
//     constructor(nome, idade) {
//         this.nome = nome;
//         this.idade = idade;
//     }
// }

// const eric = new Humano("Eric", 23);

// console.log(eric);

// console.log(Humano.prototype.idade);

// Humano.prototype.idade = "Não definida"

// console.log(eric.idade);

// console.log(Humano.prototype.idade);

// Symbol
class Aviao {
    constructor(marca, turbinas) {
        this.marca = marca
        this.turbinas = turbinas
    }
}

const asas = Symbol()

Aviao.prototype[asas] = 2

const boeing = new Aviao("Boeing", 4);

console.log(boeing);

console.log(boeing[asas]);

// Getter e Setter
class Post {
    constructor(titulo, descricao, tags) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.tags = tags;
    }

    get exibirTitulo() {
        return `Você está lendo: ${this.titulo}`;
    }

    set adicionarTags(tags) {
        const tagsArray = tags.split(", ")
        this.tags = tagsArray
    }
}

const myPost = new Post ("Algum Post", "É um post sobre alguma coisa");

console.log(myPost);

console.log(myPost.exibirTitulo);

myPost.adicionarTags = "programacao, javascript, js";

console.log(myPost);

// Herança
class Mamifero {
    constructor(patas) {
        this.patas = patas
    }
}

class Lobo extends Mamifero {
    constructor(patas, nome) {
        super(patas, patas)
        this.nome = nome
    }
}

const shrek = new Lobo(4, "Shrek")

console.log(shrek);

console.log(shrek.patas);

// Operador instanceof
console.log(shrek instanceof Lobo);

console.log(Lobo instanceof Mamifero);

console.log(new Lobo(4, "Teste") instanceof Mamifero);

console.log(new Post("a", "b") instanceof Lobo);
