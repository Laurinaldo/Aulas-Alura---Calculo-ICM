// Crie uma função que calcule o índice de massa corporal (IMC) de uma pessoa, 
// a partir de sua altura, em metros, e peso, em quilogramas, que serão recebidos como parâmetro.

alert ('Olá, vamos medir o seu cálculo IMC');

    let peso = parseFloat(prompt('Vamos começar digitando o seu peso.\nDigite o seu peso!'));
    let altura = parseFloat(prompt('Agora vamos verificar a  sua altura.\nDigite a sua altura!'));

        function calculoImc(peso, altura){

                let resultado = peso / (altura *2);
                    alert (`o seu IMC é ${resultado.toFixed(2)}!`);
                    
            }
            calculoImc(peso, altura);
            

    