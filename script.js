function verificarSenha(){
    
    let senha = document.getElementById("campoSenha").value;
    let resultado = document.getElementById ("resultado");

    if (senha ===""){
        resultado.innerHTML = "Por favor beta , digite uma senha";
        return;
    }

    let temNumero = /[0-9]/.test(senha);
    let temMaiuscula = /[A-Z]/.test(senha);
    let temSimbolo = /[@#$&*?!.]/.test(senha);
    let tamanhoBom = senha.length >= 6;


    if(!tamanhoBom || (!temNumero && !temMaiuscula && !temSimbolo)){
        resultado.innerHTML = "<h3> Senha Fraca </h3> <p>Tente melhorar.</p>"
    }

        if((temNumero || temMaiuscula || temSimbolo) && tamanhoBom){
        
            if (temNumero && temMaiuscula && temSimbolo){

                resultado.innerHTML = "<h3> Senha Forte </h3> <p>Ótima senha.</p>"
            
            } else{
                
                resultado.innerHTML = "<h3> Senha Media </h3> <p>Pode melhorar.</p>"
            }

    }

}

