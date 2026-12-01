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
        resultado.innerHTML = `<h3> Senha Fraca </h3> <p>Tente melhorar.</p>
         <img id="imagem" src="sabemuito.png" alt="Força da senha">`
    }

        if((temNumero || temMaiuscula || temSimbolo) && tamanhoBom){
        
            if (temNumero && temMaiuscula && temSimbolo){

                resultado.innerHTML = `<h3> Senha Forte </h3> <p>Ótima senha.</p>
                <img id="imagem2" src="reze.png" alt="Força da otima senha">`
            
            } else{
                
                resultado.innerHTML = `<h3> Senha Media </h3> <p>Pode melhorar.</p>
                <img id="imagem3" src="aki.png" alt="Força da media senha">`
            }

    }

}

