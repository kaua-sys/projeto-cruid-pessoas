//Importando o arquivo
import { calcDesconto } from "./scipts_calculos.js"
//Pegando elementos do Dom
const formPessoa = document.querySelector('#form-pessoa')
const divLista = document.querySelector('#div-lista-pessoa')
const formReset = document.querySelector('#btn-limpar')

//Criando o Array pessoas
const pessoas = []

//Capturar o evento submit do formulário
formPessoa.addEventListener('submit', (evt) => {
    //Interrompe o efeito padrão de submeter os dados do formuário
   evt.preventDefault()

   //Criado um objeto formulário
   const dadosFormPessoa = new FormData(formPessoa)

   //Criar um objeto literal
   const pessoa = {
    nome: dadosFormPessoa.get ('nome'),
    idade: Number(dadosFormPessoa.get ('idade')),
    renda: Number(dadosFormPessoa.get ('renda'))
   } 

   //Chamando a função addPessoa e passando o objeto literal pessoa
   addPessoa(pessoa)

   //Limpar o Formulário
   formPessoa.reset()

})
//Criando a função adicionar pessoa
const addPessoa = (objPessoa) => {
    //Adicionando o objeto literal no arrtay pessoas
    pessoas.push(objPessoa)

    //Após adcionar o objeto literal no array chama a função lisPessoas
    listPessoas()
}

//Função para listar pessoas do array
const listPessoas  = () => {
    //Limpando a div lista
    divLista.innerHTML = ''
    //Percorrer o array pessoas com o foreach
    pessoas.forEach((elem,i) => {
        divLista.innerHTML += `${i + 1} - Nome: ${elem.nome} - Idade: ${elem.idade} - Renda: ${parseFloat(elem.renda).toFixed(2).replace('.',',')} - Com desconto de ${calcDesconto(elem)} <br>`
    })
}