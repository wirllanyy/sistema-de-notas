 const prompt = require("prompt-sync")() 
    let anotacoes = {}

 function anotar(){
    
           anotacoes.data = prompt("Data: "),
           anotacoes.nota = prompt("Nota: ")
        return anotacoes; 
}
 
function agenda(){
    let acoes = (prompt("1 - Anotar \n 2 - Ver anotações \n Digite qual opção você deseja? "))
    if(acoes==='1'){
        anotar()
    } else if(acoes==='2') {
    
    } else{
        console.log("Essa opção não existe.")
    }
    return acoes;
}

agenda()


