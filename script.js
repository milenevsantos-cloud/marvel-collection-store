const form = document.getElementById('formCadastro');
const resultados = document.getElementById('resultados');
const lista = [];

form.addEventListener('submit', function(event){
    event.preventDefault();
    
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();

    if(nome && email){
        lista.push({ nome, email });
        atualizarLista();
        form.reset();
    } else {
        alert('Preencha todos os campos!');
    }
});

function atualizarLista(){
    resultados.innerHTML = '';
    lista.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${item.nome} - ${item.email}`;
        resultados.appendChild(li);
    });
}
