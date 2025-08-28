let bancoimg = [
    "imagens/abertura.png",
    "imagens/abertura2.png",
    "imagens/abertura3.png"
]

let contador = 0;

function avancar(){

    contador+=1

    if(contador >= bancoimg.length){
        contador = 0
    }

    document.getElementById("img").src = bancoimg[contador]
    

}

function voltar(){

    contador-=1

    if(contador < 0 ){
        contador = bancoimg.length - 1
    }
    
    document.getElementById("img").src = bancoimg[contador]
}

//teste

let indice = 0;

let slide = document.querySelector(".carrossel");

let imagens = document.querySelectorAll(".carrossel img");
let qtd = imagens.length;

function passarslide(){
    avancar(); // reaproveita sua função existente
}

setInterval(passarslide, 8000);  //5000 ms = 5seg

