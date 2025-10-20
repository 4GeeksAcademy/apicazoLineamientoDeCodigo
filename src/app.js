let pronoun = ['the', 'our'];
let adj = ['great', 'big'];
let noun = ['jogger', 'racoon'];
let domain = ['com', 'es','net']


function generarF(){
  let array = [];
  for (let p of pronoun) {
    for (let a of adj) {
      for (let n of noun) {
        for (let z of domain) {
          
          
          console.log(`${p}${a}${n}.${z}`);
        }
      }
    }
  }
}

const boton = document.getElementById("miBoton");
boton.addEventListener("click",generarF);