

let numeroSecreto = gerarNumeroAleatorio();
console.log(numeroSecreto)
let tentativas = 1;
mensagemInicial();

function exibirTextoNaTela(tag, texto) {
let campo = document.querySelector(tag);
campo.innerHTML = texto;
responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.1});
}
function mensagemInicial() {
exibirTextoNaTela('h1', 'advinha ai, já que você é top!');
exibirTextoNaTela('p', 'escolha um número de 1 até 50');
}
function verificarChute() {
   let chute = document.querySelector('input').value;
   console.log (chute == numeroSecreto);
    console.log (numeroSecreto);
    
    if (chute == numeroSecreto) { 
    exibirTextoNaTela('h1', `Parabéns, você acertou! O número secreto é ${numeroSecreto}`);
    exibirTextoNaTela('p', '');
    document.getElementById('reiniciar').removeAttribute('disabled');
} else{
   if(chute > numeroSecreto) { 
      exibirTextoNaTela('h1', `o número secreto é menor que ${chute}`);
   } else { exibirTextoNaTela('h1', `O número secreto é maior que ${chute}`);
   }
}
limparCampo()
}


function gerarNumeroAleatorio() {
   return Math.floor(Math.random() * 50 + 1);
}
function limparCampo() {
    chute = document.querySelector('input');
   chute.value = '';
}
function reiniciarJogo() {
   numeroSecreto = gerarNumeroAleatorio();
   limparCampo();
  mensagemInicial();
  document.getElementById('reiniciar').atribuite('dissabled',true);
}