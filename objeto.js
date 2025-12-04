const pessoa = { nome: "Chamone Darley de Freitas", idade: "Não é da sua conta." }
console.log(pessoa)

class veiculo {
    constructor(marca, modelo, ano) {
        this.marca = marca
        this.modelo = modelo
        this.ano = ano
        this._ligado = false
    }

    ligar() {
        this._ligado = true
        console.log("O veículo foi ligado.")
    }
    desligar() {
        this._ligado = false
        console.log("O veículo foi desligado.")
    }

    get ligado() {
        return this._ligado
    }
}

const novoVeiculo = new veiculo("Honda", "Civic", 2025)
console.log(novoVeiculo)
novoVeiculo.ligar()
novoVeiculo.desligar()
console.log("O veículo está desligado?", novoVeiculo.ligado)

class moto extends veiculo {
    constructor(marca, modelo, ano){
        super(marca, modelo, ano)
        this._ligado
    }
}

const novaMoto = new moto("Yamaha", "MT-78", 2025)
console.log(novaMoto)
novaMoto.ligar()

class carro extends veiculo {
    constructor(marca, modelo, ano, numeroPortas) {
        super(marca, modelo, ano)
        this.numeroPortas = numeroPortas
    }
    abrirPortas() {
    console.log("As portas do carro foram abertas.")
    }
}

const novoCarro = new carro("Ferrari", "Chamone", 2025, 4)
novoCarro.abrirPortas()
console.log(novoCarro)