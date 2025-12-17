# Orientação a Objetos em JavaScript

Este projeto foi desenvolvido como exercício da disciplina de **Orientação a Objetos com JavaScript**.

## 📌 Objetivo
Aplicar os principais conceitos de Programação Orientada a Objetos utilizando JavaScript, como:
- Abstração
- Herança
- Encapsulamento
- Polimorfismo

## 🧱 Estrutura do Projeto

### Abstração
A abstração é representada pela função construtora `Veiculo`, que define atributos e comportamentos comuns a todos os veículos.

### Herança
As funções construtoras `Carro` e `Moto` herdam as propriedades de `Veiculo` utilizando `Veiculo.call(this, ...)`, reaproveitando o código da classe base.

### Encapsulamento
O encapsulamento foi aplicado através da variável privada `_velocidade`, criada com `let` dentro do construtor `Veiculo`.  
Essa variável não pode ser acessada diretamente, apenas por meio dos métodos:
- `getVelocidade()`
- `setVelocidade()`

### Polimorfismo
O método `ligar()` foi definido na abstração `Veiculo` e sobrescrito nas classes `Carro` e `Moto`, apresentando comportamentos diferentes para cada tipo de objeto.

## 🚗 Instâncias Criadas
Foram criadas três instâncias de objetos:
- Dois carros
- Uma moto