import { criarItemDaLista } from "./scripts/criarItemDaLista.js";
const listaDeCompras = document.getElementById("lista-de-compras")

// CONFIGURANDO BOTÃO
const botaoAdicionar = document.getElementById("adicionar-item")


botaoAdicionar.addEventListener("click", (evento) => {

    evento.preventDefault();

    const itemLista = criarItemDaLista();

    // ADICIONANDO ITEM NA LISTA (com hora e data)
    listaDeCompras.appendChild(itemLista);
    
    verificarListaVazia();
})

// MENSAGEM DE LISTA VAZIA

const mensagemListaVazia = document.querySelector(".mensagem-lista-vazia");

function verificarListaVazia() {
    const itensDaLista = listaDeCompras.querySelectorAll("li");
    if (itensDaLista.length === 0) {
        mensagemListaVazia.style.display = "block"
    } else {
        mensagemListaVazia.style.display = "none"
    }
}

verificarListaVazia();