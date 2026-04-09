// Array que armazena os produtos
const listaProdutos = []

// Pegando o container onde os produtos serão exibidos
const lista_container = document.getElementById('listaProdutos')

// Pegando o formulário
let formProduto = document.getElementById('formProduto')

// Evento de envio do formulário
formProduto.addEventListener("submit", function (event) {

    // Impede a página de recarregar
    event.preventDefault()

    // Adiciona produto na lista
    addListaProdutos()

    // Atualiza a exibição na tela
    listarProdutos()
})


// Função para adicionar produto no array
function addListaProdutos(){

    // Pega o valor digitado
    let produto = document.getElementById('Produto').value.trim()

    // Se estiver vazio, não adiciona
    if(produto === "") return

    // Adiciona no array
    listaProdutos.push(produto)

    // Limpa o campo
    document.getElementById('Produto').value =""
}


// Função para listar produtos na tela
function listarProdutos(){

    // Limpa o conteúdo antes de recriar
    lista_container.innerHTML = ""

    // Percorre o array
    for (let i = 0; i < listaProdutos.length; i++){

        // Adiciona cada produto no HTML
        lista_container.innerHTML += `
            <div class="alert alert-warning d-flex justify-content-between align-items-center">
                ${listaProdutos[i]}
                <i class="fa-solid fa-trash text-danger" style="cursor:pointer" onclick="removerProduto(${i})"></i>
            </div>
        `
    }
}


// Função para remover produto
function removerProduto(index){

    // Remove do array pelo índice
    listaProdutos.splice(index, 1)

    // Atualiza a tela
    listarProdutos()
}