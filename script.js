const produtos= { "101": {
        nome: "Teclado",
        preco: "2800",
        categoria: "TI",
        cod: "T01"
    },
    "200": {
        nome: "Tshert Puma",
        preco: "100",
        categoria: "Vestimenta",
        cod: "v1"
    },
    "301": {
        nome: "Nike Air",
        preco: "500",
        categoria: "Calcados",
        cod: "C01"
    },
    "123": {
        nome: "Coca-cola",
        preco: "7.00",
        categoria:"Bebia",
        cod: "b01"
    }
};

const campoproduto=document.getElementById('cep');
const botaoBuscar =document.getElementById('botao-buscar');
const campoNome=document.getElementById('rua');
const campoPreco=document.getElementById('bairro');
const campoCategoria=document.getElementById('cidade');
const campoCod = document.getElementById('estado');


function preencherCampos(dados){
    campoCategoria.value=dados.categoria;
    campoNome.value=dados.nome;
    campoPreco.value=dados.preco;
    campoCod.value = dados.cod;
}



function limparCampos(){
    campoCategoria.value='';
    campoNome.value='';
    campoPreco.value='';
    campoCod.value = '';

}

function buscar(){
    const numeroProduto =campoproduto.value.replace('-', '');

    
        if(numeroProduto.length ===" "){
            aler("Preencha o campo")
            limparCampos()
            return
        }

        const dadosprodutos=produtos[numeroProduto];
        if(!dadosprodutos){
            alert("Codigo Inexistente no banco de dados")
        }
    
        preencherCampos(dadosprodutos);

    


}

botaoBuscar.addEventListener("click", buscar)