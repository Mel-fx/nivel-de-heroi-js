let nome = ["Aragorn", "Wonder Woman", "Thor", "Goku", "Capitão América", "Superman", "Mulher-Maravilha", "Homem-Aranha", "Batman", "Jean Grey"];
let xp = [9500, 10000, 11000, 10800, 8200, 10500, 10000, 5700,  6800,  4300];
let elo = [];

for (let i = 0; i <nome.length; i++) {
    if (xp[i] < 1000) {
        elo.push("Ferro")
    } else if(xp[i] > 1000 && xp[i] < 2001){
        elo.push("Bronze")
    } else if(xp[i] > 2000 && xp[i] < 5001){
        elo.push("Prata")
    } else if(xp[i] > 5000 && xp[i] < 7001){
        elo.push("Ouro")
    } else if(xp[i] > 7000 && xp[i] < 8001){
        elo.push("Platina")
    } else if(xp[i] > 8000 && xp[i] < 9001){
        elo.push("Ascendente")
    } else if(xp[i] > 9000 && xp[i] < 10001){
        elo.push("Imortal")
    } else {
        elo.push("Radiante")
    }
}

for(let i = 0; i < nome.length; i++){
    console.log("O herói de nome " + nome[i])
    console.log("Sua esta no nível de " + elo[i])
}