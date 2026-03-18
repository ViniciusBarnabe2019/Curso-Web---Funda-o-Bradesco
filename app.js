// Força o motor JS a interpretar o arquivo JS de um jeito mais rigoroso
// detecta erros amadores, melhora a escrita basicamente
'use strict'

const trocaTema = document.querySelector('.btn')

trocaTema.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme')

    let nomeClass = document.body.className

    if(nomeClass == 'ligth-theme'){
        this.textContent = "Escuro"
    }
    else {
        this.textContent = "Claro"
    }

    console.log('nome class atual' + nomeClass)
})