// Galassia con una faccina sorridente e (luminosa) al centro
let stars = [];

function setup() {
  createCanvas(600, 600);
  noStroke();

  // Stelle della galassia orbitanti
  for (let i = 0; i < 350; i++) {   //350 stelle

    let angle = random(TWO_PI);    // angolo casuale per la posizione orbitale  // angolo random tra 0 e 2π

    let distance = random(80, width/2); //distanza casuale dal centro  
    // 80 sta definendo un raggio interno per evitare che le stelle siano troppo vicine al centro
    //la sintassi width/2 indica la metà della larghezza del canvas, che rappresenta il raggio massimo della galassia

    stars.push(new Star(angle, distance, false)); //il costruttore Star crea una nuova stella con angolo, distanza e fixed=false
    // fixed=false indica che queste stelle non sono fisse, ma orbitano intorno al centro
  }
  
  // Stelle centrali che formano la faccina sorridente
  let smilePoints = createSmile();
  for (let p of smilePoints) {
    stars.push(new Star(0, 0, true, p.x, p.y)); 
    //questo costruttore crea stelle fisse (fixed=true) alle coordinate specificate da p.x e p.y
    //0, 0 indica che queste stelle non orbitano, ma rimangono fisse nella loro posizione
  }
}


function draw() {
  background(10, 10, 30);        //colore di sfondo scuro per simulare lo spazio
  translate(width/2, height/2);  //sposta l'origine al centro del canvas
  
  //mappa la posizione orizzontale del mouse a un fattore di velocità tra 0.5 e 2
  let factor = map(mouseX, 0, width, 0.5, 2);  //map(valore, inizio1, fine1, inizio2, fine2) 
  //map è una funzione che mappa un intervallo di valori a un altro intervallo. 
  //In questo caso, mappa la posizione orizzontale del mouse (mouseX) che va da 0 a width (larghezza del canvas) a un intervallo di velocità da 0.5 a 2.
  
  
  for (let s of stars) {
    if (!s.fixed) {        //se la stella non è fissa (cioè orbita)
      s.rotate(factor);   //aggiorna la sua posizione orbitale in base al fattore di velocità
                          //la funzione rotate calcola la nuova angolazione della stella in base alla velocità
    }
    s.show();         //disegna la stella sul canvas
                      //la funzione show disegna la stella alla sua posizione corrente
  }
}


class Star {
  constructor(angle, distance, fixed, fx=0, fy=0) {
    this.angle = angle;
    this.distance = distance; //distanza dal centro
    this.fixed = fixed;
    this.fx = fx;
    this.fy = fy;
    this.baseSpeed = 0.0001 * distance; //la velocità di rotazione dipende dalla distanza dal centro
    this.color = fixed ? color(255, 255, 180) : color(random(150,255), random(150,255), random(200,255));
    //stelle fisse (faccina) sono di colore giallo chiaro, mentre le stelle orbitanti hanno colori variabili
  }

  rotate(factor) {
    this.angle += this.baseSpeed * factor;
    //aggiorna l'angolo della stella in base alla sua velocità di base e al fattore di velocità
  }

  show() { //disegna la stella
    let x, y;
    if (this.fixed) { //se la stella è fissa (faccina)
      x = this.fx;  //usa le coordinate fisse
      y = this.fy;  //usa le coordinate fisse  
    } else {
      x = cos(this.angle) * this.distance;  //calcola la posizione orbitale usando le funzioni trigonometriche
      y = sin(this.angle) * this.distance;  //cos e sin per calcolare le coordinate x e y basate sull'angolo e la distanza
    }
    fill(this.color);   //imposta il colore della stella
    ellipse(x, y, 3, 3); //disegna la stella come un piccolo cerchio
  }
}

// Funzione che genera punti per una faccina sorridente
function createSmile() {  
  let points = [];  

  // Occhio sinistro
  for (let ang = 0; ang < TWO_PI; ang += 0.3) {  //angolo da 0 a 2π con incrementi di 0.3 per disegnare un cerchio
    //centro occhio sinistro a (-40, -30) con raggio 8
    let x = -40 + cos(ang) * 8; //centro occhio a -40 sull'asse x, raggio 8
    let y = -30 + sin(ang) * 8; //centro occhio a -30 sull'asse y, raggio 8
    points.push({x: x, y: y}); //aggiunge il punto alla lista dei punti della faccina
  }

  // Occhio destro
  for (let ang = 0; ang < TWO_PI; ang += 0.3) { //angolo da 0 a 2π con incrementi di 0.3 per disegnare un cerchio
    let x = 40 + cos(ang) * 8;  //centro occhio a 40 sull'asse x, raggio 8
    let y = -30 + sin(ang) * 8; //centro occhio a -30 sull'asse y, raggio 8
    points.push({x: x, y: y}); //aggiunge il punto alla lista dei punti della faccina
  }

  // Sorriso (arco)
  for (let ang = 0; ang < PI; ang += 0.15) {  //angolo da 0 a π con incrementi di 0.15 per disegnare un arco
    //π rappresenta metà cerchio, quindi disegna solo la parte superiore per il sorriso

    let x = cos(ang) * 50;      //cos(ang) è moltiplicato per raggio 50 per ottenere la larghezza del sorriso
    let y = 40 + sin(ang) * 20; //sin(ang) è moltiplicato per 20 per ottenere l'altezza del sorriso, centrato a y=40
    points.push({x: x, y: y});  //aggiunge il punto alla lista dei punti della faccina
  }
  return points;
}


//////////////////////////////////////////////////////////////////////////////////////////////////////////////

//LOGICA DEL SORRISO

//Concetto di base: stelle fisse e stelle orbitanti


//Due tipi di stelle:

//1) Stelle orbitanti della galassia: si muovono ruotando attorno al centro.
//2) Stelle fisse del sorriso: restano in posizioni precise per disegnare occhi e bocca.


//Logica:

//1) Le orbitanti usano coordinate polari (r,θ)(r, \theta) convertite in (x,y)(x, y).
//2) Le fisse usano direttamente coordinate (x,y)(x, y) pensate per disegnare la faccina


//Occhi: punti su due piccoli cerchi

//Forma degli occhi: piccoli cerchi di punti.
//Come si ottengono: si percorre l’angolo di un cerchio da 00 a 2π2\pi, e per ciascun angolo si calcolano (x,y)(x, y) con raggio costante.

// // Left eye
// for (let ang = 0; ang < TWO_PI; ang += 0.3) {
//   let x = -40 + cos(ang) * 8; // centro (-40, -30), raggio 8
//   let y = -30 + sin(ang) * 8;
//   points.push({x, y});
// }

// // Right eye
// for (let ang = 0; ang < TWO_PI; ang += 0.3) {
//   let x = 40 + cos(ang) * 8;  // centro (40, -30), raggio 8
//   let y = -30 + sin(ang) * 8;
//   points.push({x, y});
// }


// Parametri chiave:

//     Centro sinistro: (−40,−30)(-40, -30).
//     Centro destro: (40,−30)(40, -30).
//     Raggio: 88.
//     Step angolare: 0.3 (più piccolo = più punti = cerchio più pieno).


//Sorriso: punti su un arco

//Forma della bocca: un arco (mezza ellisse) che va da sinistra a destra.
//Come si ottiene: si percorre l’angolo da 00 a π\pi, con raggi diversi su x e y per ottenere un’ellisse più “morbida”.


// // Smile (arc)
// for (let ang = 0; ang < PI; ang += 0.15) {
//   let x = cos(ang) * 50;      // raggio orizzontale 50
//   let y = 40 + sin(ang) * 20; // raggio verticale 20, spostato verso il basso
//   points.push({x, y});
// }


//Parametri chiave:

//Centro orizzontale: allineato al centro del canvas (dopo translate(width/2, height/2)).
//Offset verticale: +40 per posizionare il sorriso sotto gli occhi.
//Raggio orizzontale: 50.
//Raggio verticale: 20.
//Step angolare: 0.15 (più piccolo = arco più dettagliato).
