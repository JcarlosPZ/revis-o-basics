var caixaVermelha = document.getElementById('caixa-vermelha');
 var caixaAzul = document.querySelectorAll('.caixa-azul');
var especial = document.querySelector('[data-tipo="especial"]');


window.alert(caixaVermelha.textContent);
caixaAzul.forEach(function(azul){
    window.alert(azul.textContent);
});
window.alert(especial.textContent);
console.log(caixaVermelha.textContent);
caixaAzul.forEach(function(azul){
    console.log(azul.textContent);
});
console.log(especial.textContent);
