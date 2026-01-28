
const formulario = document.querySelector('#formulario')
const titulo = document.querySelector('#titulo')
const post = document.querySelector('#post')


const renderizartitulo = document.querySelector('#renderizar-titulo')
const renderizarpost = document.querySelector('#renderizar-paragrafo')

formulario.addEventListener('submit', event =>{
event.preventDefault()


const data = {

title: titulo.value,
body : post.value,
userId: 1
}

fetch(' https://jsonplaceholder.typicode.com/posts',{
    method:'post',
    body:JSON.stringify(data),
    headers: {"Content-type": "application/json; charset=UTF-8"}
}).then(response => response.json()).then(data =>{
   
    renderizartitulo.innerHTML = data.title
    renderizarpost.innerHTML = data.body
})
})


const botao = document.querySelector('#botao')

botao.addEventListener('click', ()=>{
    formulario.classList.toggle('none')
})