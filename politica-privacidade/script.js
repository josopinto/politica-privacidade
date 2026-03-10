document.getElementById("formCadastro").addEventListener("submit", function(e){

    let politica = document.getElementById("politica")
    
    if(!politica.checked){
    
    alert("Você precisa aceitar a Política de Privacidade")
    
    e.preventDefault()
    
    }
    
    })