//Pegando elementos do Dom
const formPessoa = document.querySelector('#div-form-pessoa')
const divLista = document.querySelector('#div-list-pessoa')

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
    idade: dadosFormPessoa.get ('idade'),
    renda: dadosFormPessoa.get ('renda')
   } 


})

//