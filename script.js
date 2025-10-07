const Background = document.querySelector(".background"); 
const Backgrounds = [
    "./maps/map-01.gif",
    "./maps/map-02.gif",
    "./maps/map-03.gif"
]

const random = Math.floor(Math.random() * Backgrounds.length)
Background.src = Backgrounds[random]

const Character = document.querySelector(".character")

const Position = {
    top: 900, //Top do SEU css
    left: 0
}
function Move (top,left){
    //Função para o meu personagem se mover;
    Character.style.top = top + "px";
    Character.style.left = left + "px";
}


document.addEventListener('keydown',(event)=>{
    if (event.key  == "ArrowLeft"){
        console.log(Position.left)
        Position.left -= 10
        Character.src = "./hero/walk.gif" //animação do personagem ANDAR
    }
    else if (event.key == "ArrowRight"){
        console.log(Position.left)
        Position.left += 10
        Character.src = "./hero/walk.gif" //animação do personagem ANDAR
    }
    Move(Position.top,Position.left)
})