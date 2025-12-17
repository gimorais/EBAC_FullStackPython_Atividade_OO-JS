function Veiculo(marca, modelo, ano) {
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;

    let _velocidade = 0;

    this.getVelocidade = function() {
        return _velocidade;
    }

    this.setVelocidade = function(aceleracao) {
        if (aceleracao >= 0 && aceleracao <= 300) {
            _velocidade = aceleracao;
        } else {
            console.log('Velocidade inválida');
        }
    }

    this.ligar = function() {
        console.log('Veículo ligado');
    }
}

function Carro(marca, modelo, ano, portas) {
    Veiculo.call(this, marca, modelo, ano);
/* 
    Carro.prototype = Object.create(Veiculo.prototype);
    Carro.prototype.constructor = Carro; 
*/
    this.portas = portas;

    this.ligar = function() {
        console.log('Carro ligado com a chave');
    }

}

function Moto(marca, modelo, ano, cilindradas) {
    Veiculo.call(this, marca, modelo, ano);
/* 
    Moto.prototype = Object.create(Veiculo.prototype);
    Moto.prototype.constructor = Moto; 
*/
    this.cilindradas = cilindradas;

    this.ligar = function() {
        console.log('Moto ligada com o botão');
    }
}

const carro1 = new Carro('Toyota', 'Corolla', 2020, 4);
const carro2 = new Carro('Ford', 'Mustang', 2021, 2);
const moto1 = new Moto('Honda', 'CB500', 2019, 500);

carro1.setVelocidade(120);
carro2.setVelocidade(150);
moto1.setVelocidade(80);

carro1.ligar();
carro2.ligar();
moto1.ligar();

console.log(carro1);
console.log(carro2);
console.log(moto1);