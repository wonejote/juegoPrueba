
const jugador = document.querySelector(".jugador");
const pantalla = document.querySelector(".pantalla");
const todasLasCajas = [];

class Caja{
    static contador = 0;
    constructor(){
        this.caja = document.createElement("div"); 
        this.posX = (Math.floor(Math.random()*10))*64;
        this.posY = (Math.floor(Math.random()*10))*64  - 64;
        this.crearCaja();
        this.caja.style.position = "absolute";
        this.caja.display ="inline-block"
        console.log("pos x: "+this.posX + "pos y: "+this.posY);
        Caja.contador++;
    }
   crearCaja(){
    
    this.caja.style.width = "64px";
    this.caja.style.height = "64px";
    this.caja.style.backgroundColor = "blue";
    this.caja.style.transform = "translate("+ this.posX + "px," + this.posY + "px)";
    this.caja.innerText = "x: "+this.posX + " y: "+ (this.posY + 64);
    pantalla.appendChild(this.caja);
    console.log("se hizo una caja");
    }

    checkCollision(){
        if (this.posX == newJugador.positionX && this.posY +64 == newJugador.positionY  ){
            this.eliminarCaja();
            Caja.contador--;
            console.log(Caja.contador);
            if (Caja.contador == 0){creación();}
            delete this;
        }
    }

    eliminarCaja(){
        this.caja.remove(); 
        const index = todasLasCajas.indexOf(this);
        if (index > -1) {
            todasLasCajas.splice(index, 1); 
        }

        console.log("Instancia de Caja eliminada");
    }
    

}

//setInterval(creación,10000);
function creación(){
for (let i = 0; i < 5; i++) {
    let caja = new Caja();
    todasLasCajas.push(caja);
}}
creación();


class Jugador{
    
    constructor(){
        this.moviendo = false;
        this.positionX = 0;
        this.positionY = 0;
        jugador.style.transform = "translateX("+ 0 + "px)";
    }
    moverX(dir){
        if (this.moviendo){return;}
        this.moviendo = true;
        this.positionX += (dir == 1 ? 64 : -64);
        this.mover()
        
    }
    moverY(dir){
        if (this.moviendo){return;}
        this.moviendo = true;
        this.positionY += (dir == 1 ? 64 : -64);
        this.mover();
        
        
    }
    mover()
    {
        jugador.style.transform =
         "translate("+ this.positionX + "px," + this.positionY + "px)";
         console.log("jugador x: "+ this.positionX + "jugador y: " + this.positionY);
         todasLasCajas.forEach(caja => caja.checkCollision());
         jugador.innerText = "jdr x: "+ this.positionX + " jdr y: " + this.positionY;
         setTimeout(() => {
            this.moviendo = false;
        }, 100);
    }

}

const newJugador = new Jugador();




document.addEventListener("keydown", function(event)  {

switch(event.key){
    
    case "ArrowLeft":
        if (newJugador.positionX > 0 && !newJugador.moviendo ){
        newJugador.moverX(-1);}
        break;

    case "ArrowRight":
       if (newJugador.positionX < 576 && !newJugador.moviendo){
        newJugador.moverX(1);}
        break;

    case "ArrowUp":
        if (newJugador.positionY >= 64 && !newJugador.moviendo){
        newJugador.moverY(-1);
        }
        break;

    case "ArrowDown":
        if (newJugador.positionY < 576 && !newJugador.moviendo){
        newJugador.moverY(1);}
        break;
}
})