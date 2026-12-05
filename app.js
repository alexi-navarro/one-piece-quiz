/* Tipos: mc (opción múltiple), tf (verdadero/falso), text (escribir), multi (varias correctas), order (ordenar), match (relacionar) */
const QUESTIONS = [
  /* ---------- FÁCIL ---------- */
  {d:"facil", t:"text", q:"Escribe el nombre completo del protagonista de One Piece.", a:["Monkey D. Luffy"], show:"Monkey D. Luffy", e:"Luffy sueña con encontrar el One Piece y convertirse en el Rey de los Piratas."},
  {d:"facil", t:"tf", q:"Luffy comió la Mera Mera no Mi, la fruta del fuego.", a:false, e:"Esa fruta es de su hermano Ace. Luffy comió la Gomu Gomu no Mi, que le dio un cuerpo de goma."},
  {d:"facil", t:"mc", q:"¿Quién fue el primer miembro en unirse a la tripulación de los Sombrero de Paja?", a:"Roronoa Zoro", w:["Nami","Sanji","Usopp"], e:"Luffy lo libera en la base marine de Shells Town y Zoro acepta unirse."},
  {d:"facil", t:"mc", q:"¿Quién le dio su sombrero de paja a Luffy?", a:"Shanks el Pelirrojo", w:["Gol D. Roger","Barbablanca","Dragon"], e:"Shanks se lo confió con la promesa de que se lo devolviera cuando fuera un gran pirata."},
  {d:"facil", t:"match", q:"Relaciona a cada tripulante con su oficio.", pairs:[["Nami","Navegante"],["Sanji","Cocinero"],["Chopper","Médico"],["Franky","Carpintero"]], e:"Cada uno es clave para que el Thousand Sunny llegue a buen puerto."},
  {d:"facil", t:"text", q:"Completa: el sueño de Sanji es encontrar el ______, el mar legendario donde conviven peces de los cuatro mares.", a:["All Blue"], show:"All Blue", e:"El All Blue es el mar donde conviven peces de los cuatro mares."},
  {d:"facil", t:"mc", q:"¿Cuál es el sueño de Usopp?", a:"Convertirse en un valiente guerrero del mar", w:["Ser el mejor cocinero del mundo","Ser el Rey de los Piratas","Dibujar un mapa del mundo entero"], e:"Usopp quiere ser un valiente guerrero del mar, como su padre Yasopp."},
  {d:"facil", t:"tf", q:"El sueño de Zoro es ser el mejor espadachín del mundo.", a:true, e:"Zoro quiere superar a Dracule Mihawk para lograrlo."},
  {d:"facil", t:"multi", q:"¿Cuáles de estos personajes son miembros de la tripulación de los Sombrero de Paja?", a:["Nico Robin","Franky","Brook"], w:["Shanks","Trafalgar Law","Portgas D. Ace"], e:"Shanks, Law y Ace tienen sus propias tripulaciones."},
  {d:"facil", t:"tf", q:"Monkey D. Garp, vicealmirante de la Marina, es el abuelo de Luffy.", a:true, e:"Garp fue un héroe de la Marina, aunque no pudo evitar que su nieto se hiciera pirata."},
  {d:"facil", t:"mc", q:"¿Quién construyó el Thousand Sunny?", a:"Franky", w:["Usopp","Iceburg","Zoro"], e:"Franky, el carpintero cyborg, lo construyó con la madera del árbol Adam."},

  {d:"facil", t:"classify", q:"Marca cada afirmación como verdadera o falsa.", cats:["Verdadero","Falso"], items:[["Nami es la navegante de la tripulación","Verdadero"],["Sanji usa espadas para luchar","Falso"],["Brook es un esqueleto viviente","Verdadero"],["Usopp es el capitán de los Sombrero de Paja","Falso"]], e:"Sanji pelea con patadas y el capitán es Luffy."},
  {d:"facil", t:"slider", q:"¿Cuántos años tiene Luffy al comenzar la historia?", min:10, max:30, a:17, e:"Luffy zarpa a los 17 años en su pequeño bote."},
  {d:"facil", t:"cloze", q:"Completa la frase.", text:"Luffy comió la {0} no Mi y sueña con ser el {1} de los Piratas.", blanks:[{a:"Gomu Gomu", o:["Gomu Gomu","Mera Mera","Hana Hana"]},{a:"Rey", o:["Rey","Capitán","Almirante"]}], e:"La Gomu Gomu no Mi le dio un cuerpo de goma."},
  {d:"facil", t:"scramble", q:"Ordena las letras para formar el nombre del médico de la tripulación.", a:"CHOPPER", e:"Tony Tony Chopper es un reno que comió la Hito Hito no Mi."},
  {d:"facil", t:"emoji", q:"Adivina el personaje a partir de las pistas. Escribe su nombre completo.", clue:"🔥👊🤠", a:["Portgas D. Ace"], show:"Portgas D. Ace", e:"Ace, apodado 'Puño de Fuego', usa la Mera Mera no Mi."},

  /* ---------- MEDIA ---------- */
  {d:"media", t:"text", q:"¿Cómo se llamaba el primer barco de los Sombrero de Paja?", a:["Going Merry"], show:"Going Merry", e:"El Going Merry fue un regalo de Kaya. Más tarde Franky construye el Thousand Sunny."},
  {d:"media", t:"match", q:"Relaciona a cada personaje con su Fruta del Diablo.", pairs:[["Portgas D. Ace","Mera Mera no Mi"],["Brook","Yomi Yomi no Mi"],["Tony Tony Chopper","Hito Hito no Mi"],["Barbablanca","Gura Gura no Mi"]], e:"Fuego, resurrección, inteligencia humana y temblores: cada fruta define a su dueño."},
  {d:"media", t:"mc", q:"¿Qué es lo que Nico Robin busca descifrar a lo largo de la historia?", a:"Los Poneglyphs", w:["Los mapas de Nami","Las Armas Ancestrales perdidas","Los diarios de Vegapunk"], e:"Los Poneglyphs guardan la historia real del Siglo Vacío, algo prohibido por el Gobierno Mundial."},
  {d:"media", t:"mc", q:"¿En qué pueblo fue ejecutado Gol D. Roger, el Rey de los Piratas?", a:"Loguetown", w:["Marineford","Water 7","Alabasta"], e:"Su ejecución en Loguetown, con sus últimas palabras, inició la Gran Era de los Piratas."},
  {d:"media", t:"mc", q:"¿Qué pirata, llamado 'el hombre más fuerte del mundo', muere en la Guerra de Marineford?", a:"Barbablanca (Edward Newgate)", w:["Kaido","Gol D. Roger","Shanks"], e:"Barbablanca muere en Marineford tras la batalla por salvar a Ace."},
  {d:"media", t:"tf", q:"En su estilo Santoryu, Zoro lucha con tres espadas y sostiene una con la boca.", a:true, e:"Dos espadas van en las manos y la tercera entre los dientes."},
  {d:"media", t:"mc", q:"¿Quién es el hermano de Luffy y Ace, al que se creía muerto?", a:"Sabo", w:["Koby","Law","Vivi"], e:"Los tres juraron ser hermanos de niños. Sabo reaparece en el Ejército Revolucionario."},
  {d:"media", t:"text", q:"Escribe el nombre completo del padre de Luffy y líder del Ejército Revolucionario.", a:["Monkey D. Dragon"], show:"Monkey D. Dragon", e:"Dragon es el hombre más buscado por el Gobierno Mundial."},
  {d:"media", t:"order", q:"Ordena a estos tripulantes según su entrada en la tripulación, del primero al último.", a:["Zoro","Nami","Usopp","Sanji"], e:"Zoro en Shells Town, Nami tras Orange Town, Usopp en Syrup Village y Sanji en el Baratie."},
  {d:"media", t:"mc", q:"¿En qué arco se enfrenta Luffy a Sir Crocodile?", a:"Alabasta", w:["Skypiea","Thriller Bark","Dressrosa"], e:"Luffy y la princesa Vivi intentan frenar el golpe de Estado de Crocodile."},
  {d:"media", t:"mc", q:"¿Qué isla de arqueólogos fue destruida con un Buster Call?", a:"Ohara", w:["Alabasta","Water 7","Jaya"], e:"Ohara fue arrasada por estudiar el Siglo Vacío. Robin fue la única superviviente."},

  {d:"media", t:"classify", q:"Clasifica cada Fruta del Diablo según su tipo.", cats:["Paramecia","Logia","Zoan"], items:[["Mera Mera no Mi","Logia"],["Gura Gura no Mi","Paramecia"],["Hito Hito no Mi (Chopper)","Zoan"],["Hie Hie no Mi","Logia"]], e:"Las Logia convierten el cuerpo en un elemento, las Zoan en un animal y las Paramecia dan poderes especiales."},
  {d:"media", t:"slider", q:"¿Cuántos miembros formaban los Shichibukai, el grupo de corsarios aliados del Gobierno Mundial?", min:1, max:12, a:7, e:"Como indica su nombre, eran siete. El sistema fue abolido más adelante."},
  {d:"media", t:"cloze", q:"Completa la frase.", text:"El Thousand Sunny lo construyó {0}, y el barco anterior de la tripulación fue el {1}.", blanks:[{a:"Franky", o:["Franky","Iceburg","Usopp"]},{a:"Going Merry", o:["Going Merry","Moby Dick","Red Force"]}], e:"El Going Merry se despidió de la tripulación en Water 7."},
  {d:"media", t:"scramble", q:"Ordena las letras: el reino desértico de la princesa Vivi.", a:"ALABASTA", e:"Alabasta es el escenario del arco de Crocodile."},
  {d:"media", t:"timed", sec:10, q:"¡Relámpago! ¿Cuál es el apodo de Luffy?", a:"Sombrero de Paja", w:["Gata Ladrona","Cazador de Piratas","Pierna Negra"], e:"Los otros apodos son de Nami, Zoro y Sanji."},
  {d:"media", t:"emoji", q:"Adivina el personaje a partir de las pistas. Escribe su nombre completo.", clue:"🎻💀🎶", a:["Brook"], show:"Brook", e:"Brook es el músico: un esqueleto que toca el violín gracias a la Yomi Yomi no Mi."},

  {d:"media", t:"mc", q:"¿Qué oficio tiene Jinbe en la tripulación de los Sombrero de Paja?", a:"Timonel", w:["Cocinero","Médico","Músico"], e:"Jinbe es el timonel y se encarga de llevar el barco por las corrientes más peligrosas."},
  {d:"media", t:"mc", q:"¿Qué tipo de ser es Jinbe?", a:"Un hombre-pez (tiburón ballena)", w:["Un gigante","Un hombre-visón","Un humano con una fruta Zoan"], e:"Jinbe es un hombre-pez de la Isla Gyojin, de la especie del tiburón ballena."},
  {d:"media", t:"emoji", q:"Adivina el personaje a partir de las pistas. Escribe su nombre completo.", clue:"🦈🥋🌊", a:["Jinbe","Jinbei","Jimbei"], show:"Jinbe", e:"Jinbe, el 'Caballero del Mar', es un maestro del karate de los hombres-pez."},
  {d:"media", t:"tf", q:"Jinbe fue uno de los Shichibukai antes de unirse a los Sombrero de Paja.", a:true, e:"Era uno de los siete Shichibukai y más tarde dejó el cargo."},
  {d:"media", t:"match", q:"Relaciona a cada miembro de la tripulación con su oficio.", pairs:[["Jinbe","Timonel"],["Nico Robin","Arqueóloga"],["Usopp","Francotirador"],["Brook","Músico"]], e:"Cada uno aporta algo único a la tripulación."},

  /* ---------- DIFÍCIL ---------- */
  {d:"dificil", t:"mc", q:"¿Cuál es el verdadero nombre de la fruta de Luffy, revelado durante el arco de Wano?", a:"Hito Hito no Mi, Modelo: Nika", w:["Gomu Gomu no Mi, Modelo: Sol","Zoan Mítica: Fénix","Hito Hito no Mi, Modelo: Daibutsu"], e:"Es una Zoan Mítica. Despierta el Gear 5, el 'Guerrero de la Liberación'."},
  {d:"dificil", t:"text", q:"¿Cuántos berries de recompensa tenía Luffy tras derrotar a Kaido en Wano? Escribe la cifra.", a:["3000000000","3000 millones","3 mil millones"], show:"3.000.000.000", e:"Pasó de 1.500 millones a 3.000 millones y se le reconoce como uno de los Cuatro Emperadores."},
  {d:"dificil", t:"text", q:"¿Cómo se llama la isla donde se esconde el One Piece?", a:["Laugh Tale","Laughtale","Raftel"], show:"Laugh Tale", e:"Antes se llamaba Raftel. Roger la renombró Laugh Tale tras descubrir el tesoro."},
  {d:"dificil", t:"mc", q:"¿Quién fue el vicecapitán de Gol D. Roger, apodado 'el Rey Oscuro'?", a:"Silvers Rayleigh", w:["Crocus","Benn Beckman","Marco"], e:"Rayleigh fue la mano derecha de Roger y más tarde entrenó a Luffy en las islas Sabaody."},
  {d:"dificil", t:"mc", q:"¿Qué Fruta del Diablo posee Trafalgar Law?", a:"Ope Ope no Mi", w:["Nikyu Nikyu no Mi","Suke Suke no Mi","Mero Mero no Mi"], e:"La Ope Ope no Mi crea una zona donde Law puede cortar, mover y reordenar lo que quiera."},
  {d:"dificil", t:"multi", q:"Barbanegra es el único con dos Frutas del Diablo. ¿Cuáles son?", a:["Yami Yami no Mi","Gura Gura no Mi"], w:["Hie Hie no Mi","Mera Mera no Mi","Goro Goro no Mi"], e:"Consiguió la Gura Gura no Mi tras la muerte de Barbablanca."},
  {d:"dificil", t:"mc", q:"¿Qué Arma Ancestral es un gigantesco barco de guerra?", a:"Pluton", w:["Poseidón","Urano","Atlas"], e:"Pluton es la nave de guerra. Poseidón es la capacidad de Shirahoshi para llamar a los Reyes del Mar."},
  {d:"dificil", t:"text", q:"¿Cómo se llama el Almirante de la Marina que posee la Magu Magu no Mi (magma)? Vale su apodo o su nombre.", a:["Akainu","Sakazuki"], show:"Akainu (Sakazuki)", e:"Akainu fue nombrado Almirante de flota tras la Guerra de Marineford."},
  {d:"dificil", t:"order", q:"Ordena estos arcos del anime del más antiguo al más reciente.", a:["Alabasta","Skypiea","Water 7","Marineford","Wano"], e:"Es el orden de la historia, de la Grand Line hasta el País de Wano."},
  {d:"dificil", t:"timed", sec:10, q:"¡Relámpago! ¿Qué apodo tiene Trafalgar Law?", a:"Cirujano de la Muerte", w:["Ojos de Halcón","Puño de Fuego","Rey Oscuro"], e:"Law es capitán de los Piratas Heart y uno de los Peores de la Generación."},
  {d:"dificil", t:"mc", q:"¿Qué estilo de lucha domina Jinbe?", a:"Karate Gyojin (karate de los hombres-pez)", w:["Rokushiki","Santoryu","Nitoryu"], e:"El Karate Gyojin le permite controlar el agua que hay a su alrededor, incluida la del cuerpo de sus rivales."},
  {d:"dificil", t:"mc", q:"¿Quién fue el capitán de los Piratas del Sol, a quien Jinbe admiraba?", a:"Fisher Tiger", w:["Arlong","Hody Jones","Vander Decken IX"], e:"Jinbe fue el contramaestre de los Piratas del Sol bajo el mando de Fisher Tiger."}
];
if(typeof ARC_QUESTIONS !== "undefined") QUESTIONS.push(...ARC_QUESTIONS);

const ARC_LIST = ["Romance Dawn","Orange Town","Syrup Village","Baratie","Arlong Park","Loguetown","Reverse Mountain","Whisky Peak","Little Garden","Drum Island","Alabasta","Jaya","Skypiea","Long Ring Long Land","Water 7","Enies Lobby","Thriller Bark","Sabaody Archipelago","Amazon Lily","Impel Down","Marineford","Post-War","Fish-Man Island","Punk Hazard","Dressrosa","Zou","Whole Cake Island","Levely (Reverie)","Wano","Egghead"];
/* Arco de las preguntas generales: el más tardío en el que aparece lo que se pregunta, para no dar spoilers */
const OLD_ARC_MAP = [
  ["protagonista de One Piece","Romance Dawn"],["Luffy comió la Mera Mera","Romance Dawn"],["primer miembro en unirse","Romance Dawn"],
  ["le dio su sombrero de paja","Romance Dawn"],["El sueño de Zoro","Romance Dawn"],
  ["años tiene Luffy","Romance Dawn"],["Luffy comió la {0}","Romance Dawn"],["apodo de Luffy","Romance Dawn"],
  ["estilo Santoryu","Orange Town"],["sueño de Usopp","Syrup Village"],["primer barco","Syrup Village"],
  ["sueño de Sanji","Baratie"],["según su entrada en la tripulación","Baratie"],["Gol D. Roger, el Rey de los Piratas","Loguetown"],
  ["Sir Crocodile","Alabasta"],["Nico Robin busca descifrar","Alabasta"],["Arma Ancestral es un gigantesco","Alabasta"],["🔥👊🤠","Alabasta"],
  ["Shichibukai, el grupo","Alabasta"],["Ordena las letras: el reino","Alabasta"],
  ["médico de la tripulación","Drum Island"],
  ["construyó el Thousand Sunny","Enies Lobby"],["Thousand Sunny lo construyó","Enies Lobby"],["isla de arqueólogos","Enies Lobby"],
  ["Marca cada afirmación","Thriller Bark"],["🎻💀🎶","Thriller Bark"],["son miembros de la tripulación de los Sombrero de Paja","Thriller Bark"],
  ["vicecapitán de Gol D. Roger","Sabaody Archipelago"],
  ["Monkey D. Garp","Marineford"],["Relaciona a cada personaje con su Fruta del Diablo","Marineford"],["hombre más fuerte del mundo","Marineford"],
  ["padre de Luffy y líder","Marineford"],["Barbanegra es el único con dos","Marineford"],["Magu Magu no Mi","Marineford"],
  ["Clasifica cada Fruta","Marineford"],["tipo de ser es Jinbe","Marineford"],["🦈🥋🌊","Marineford"],["Jinbe fue uno de los Shichibukai","Marineford"],
  ["Relaciona a cada tripulante con su oficio","Water 7"],
  ["hermano de Luffy y Ace","Dressrosa"],
  ["Fruta del Diablo posee Trafalgar Law","Punk Hazard"],["apodo tiene Trafalgar Law","Punk Hazard"],
  ["estilo de lucha domina Jinbe","Fish-Man Island"],["capitán de los Piratas del Sol","Fish-Man Island"],
  ["verdadero nombre de la fruta de Luffy","Wano"],["recompensa tenía Luffy","Wano"],["isla donde se esconde el One Piece","Wano"],
  ["del más antiguo al más reciente","Wano"],["oficio tiene Jinbe","Wano"],["Relaciona a cada miembro de la tripulación","Wano"]
];
QUESTIONS.forEach(q=>{
  if(q.arc) return;
  const hay = [q.q, q.text, q.clue].filter(Boolean).join(" ");
  const m = OLD_ARC_MAP.find(([s])=>hay.includes(s));
  if(m) q.arc = m[1];
});
let selectedArcs = new Set();

const QUIZ_SIZE = 50;
const LABEL = {facil:"Fácil", media:"Media", dificil:"Difícil"};
const TYPE_LABEL = {mc:"Opción múltiple", tf:"Verdadero o falso", text:"Escribe la respuesta", multi:"Varias correctas", order:"Ordénalo", match:"Relaciona",
  classify:"Clasifica", slider:"Desliza", cloze:"Completa la frase", scramble:"Letras revueltas", timed:"Contrarreloj", emoji:"Adivina con emojis"};
const HOW = {
  classify:"Elige la categoría de cada elemento y pulsa «Comprobar».",
  slider:"Mueve el control hasta tu número y pulsa «Comprobar».",
  cloze:"Elige la palabra correcta en cada hueco y pulsa «Comprobar».",
  scramble:"Toca las letras en orden para formar la palabra. Tócalas de nuevo para quitarlas.",
  timed:"Tienes pocos segundos: ¡elige rápido!",
  emoji:"Escríbelo completo (no vale solo una parte). Pulsa Enter o «Comprobar».",
  tf:"", mc:"", text:"Escríbelo completo (no vale solo una parte). Pulsa Enter o «Comprobar».",
  multi:"Marca todas las correctas y pulsa «Comprobar».",
  order:"Usa las flechas ▲ ▼ para colocar cada elemento y pulsa «Comprobar».",
  match:"Elige la pareja de cada uno y pulsa «Comprobar»."
};

const app = document.getElementById("app");
const boat = document.getElementById("boat");
const route = document.getElementById("route");
let order, idx, score, answers, history, timerId, playerName = "";

function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}
function esc(s){ return String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function norm(s){ return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]/g,""); }
function moveBoat(done){
  const span = route.clientWidth - 38 - 44;
  boat.style.left = Math.max(0,(done/order.length)*span) + "px";
}

function intro(){
  clearInterval(timerId);
  boat.style.left = "0px";
  app.innerHTML = `
    <div class="intro">
      <h2>¿Cómo te llamas, pirata?</h2>
      <p class="how" style="margin:0 0 14px">Tu nombre aparecerá en el cartel de BUSCADO al terminar el quiz.</p>
      <input class="txt" id="pname" type="text" maxlength="22" autocomplete="off" spellcheck="false" placeholder="Escribe tu nombre..." aria-label="Tu nombre" value="${esc(playerName)}">
      <div class="actions"><button class="btn" id="go">Zarpar</button></div>
    </div>`;
  const inp = document.getElementById("pname");
  function go(){
    const v = inp.value.trim().replace(/\s+/g," ");
    if(!v){ inp.focus(); return; }
    playerName = v; arcsScreen();
  }
  document.getElementById("go").addEventListener("click", go);
  inp.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); go(); } });
  inp.focus({preventScroll:true});
}

function arcsScreen(){
  clearInterval(timerId);
  boat.style.left = "0px";
  app.innerHTML = `
    <div class="arcs">
      <h2>¿Qué arcos has visto?</h2>
      <p class="how" style="margin:0 0 12px">Marca hasta dónde has llegado: al marcar un arco se marcan también todos los anteriores. Solo saldrán preguntas de los arcos marcados, para que no te spoileemos el resto.</p>
      <div class="arcbtns"><button type="button" class="btn ghost" id="arcall">Marcar todos</button><button type="button" class="btn ghost" id="arcnone">Quitar todos</button></div>
      <div class="arcgrid">${ARC_LIST.map((a,i)=>`<label class="arcopt"><input type="checkbox" value="${esc(a)}" ${selectedArcs.has(a)?"checked":""}><span><b>${i+1}.</b> ${esc(a)}</span></label>`).join("")}</div>
      <p class="arccount" id="arccount"></p>
      <div class="actions spread"><button type="button" class="btn ghost" id="arcback">Atrás</button><button type="button" class="btn" id="arcgo">Empezar</button></div>
    </div>`;
  const boxes = [...app.querySelectorAll(".arcopt input")];
  const go = document.getElementById("arcgo"), cnt = document.getElementById("arccount");
  function update(){
    selectedArcs = new Set(boxes.filter(b=>b.checked).map(b=>b.value));
    const n = QUESTIONS.filter(q=>q.arc && selectedArcs.has(q.arc)).length;
    go.disabled = n === 0;
    cnt.textContent = n === 0 ? "Marca al menos un arco para empezar."
      : `${selectedArcs.size} ${selectedArcs.size===1?"arco":"arcos"} · ${n} preguntas disponibles · jugarás ${Math.min(QUIZ_SIZE,n)} al azar.`;
  }
  boxes.forEach((b,i)=>b.addEventListener("change",()=>{
    /* Los arcos son acumulativos: marcar uno marca los anteriores; desmarcar uno desmarca los siguientes */
    if(b.checked) boxes.slice(0,i).forEach(x=>x.checked = true);
    else boxes.slice(i+1).forEach(x=>x.checked = false);
    update();
  }));
  document.getElementById("arcall").addEventListener("click",()=>{ boxes.forEach(b=>b.checked=true); update(); });
  document.getElementById("arcnone").addEventListener("click",()=>{ boxes.forEach(b=>b.checked=false); update(); });
  document.getElementById("arcback").addEventListener("click", intro);
  go.addEventListener("click", begin);
  update();
}

function begin(){
  const pool = QUESTIONS.map((_,i)=>i).filter(i=>QUESTIONS[i].arc && selectedArcs.has(QUESTIONS[i].arc));
  const pick = shuffle(pool).slice(0, QUIZ_SIZE);
  const g = {facil:[], media:[], dificil:[]};
  pick.forEach(i=>g[QUESTIONS[i].d].push(i));
  order = [...g.facil, ...g.media, ...g.dificil];
  idx = 0; score = 0; answers = []; history = [];
  render();
}

function render(){
  if(idx >= order.length) return showResult();
  const item = QUESTIONS[order[idx]];
  const t = item.t;
  clearInterval(timerId);
  moveBoat(idx);
  app.innerHTML = `
    <div class="meta"><span><span class="coin" aria-hidden="true">฿</span>Pregunta ${idx+1} de ${order.length}</span><span><span class="ttype">${TYPE_LABEL[t]}</span><span class="tag ${item.d}">${LABEL[item.d]}</span></span></div>
    ${item.arc ? `<div class="arcname">Arco: ${esc(item.arc)}</div>` : ""}
    <h2>${esc(item.q)}</h2>
    ${item.clue ? `<div class="clue" aria-label="Pista en emojis">${esc(item.clue)}</div>` : ""}
    ${HOW[t] ? `<p class="how">${HOW[t]}</p>` : ""}
    <div id="body"></div>
    <div class="why" id="why"><b></b><span></span></div>
    <div class="actions">
      <button class="btn ghost" id="hint" hidden>Pista</button>
      <button class="btn" id="check" hidden>Comprobar</button>
      <button class="btn" id="next" hidden>${idx===order.length-1?"Ver mi recompensa":"Siguiente isla"}</button>
    </div>`;
  const $ = id => document.getElementById(id);
  const ctx = {item, body:$("body"), check:$("check"), hint:$("hint"), done};
  BUILDERS[t](ctx);

  function done(ok, detail, given){
    answers.push(ok); history.push({item, ok, given}); if(ok) score++;
    const why = $("why");
    why.querySelector("b").textContent = ok ? "¡Correcto!" : "Casi...";
    why.querySelector("span").textContent = (detail ? detail + " " : "") + item.e;
    why.classList.add("show");
    $("check").hidden = true; $("hint").hidden = true;
    const next = $("next");
    next.hidden = false; next.focus({preventScroll:true});
    next.addEventListener("click",()=>{ idx++; render(); });
  }
}

const BUILDERS = {
  /* Opción múltiple */
  mc(c){
    const {item} = c;
    const opts = shuffle([item.a, ...item.w]);
    c.body.innerHTML = `<div class="opts">${opts.map((o,i)=>`<button class="opt" data-v="${esc(o)}"><span class="k">${"ABCD"[i]}</span>${esc(o)}</button>`).join("")}</div>`;
    const buttons = [...c.body.querySelectorAll(".opt")];
    buttons.forEach(b=>b.addEventListener("click",()=>{
      const ok = b.dataset.v === item.a;
      buttons.forEach(x=>{
        x.disabled = true;
        if(x.dataset.v === item.a) x.classList.add("ok");
        else if(x===b) x.classList.add("bad");
        else x.classList.add("dim");
      });
      c.done(ok, ok ? "" : "La respuesta era: " + item.a + ".", b.dataset.v);
    }));
  },

  /* Verdadero o falso */
  tf(c){
    const {item} = c;
    c.body.innerHTML = `<div class="tfgrid">
      <button class="opt" data-v="true">✔ Verdadero</button>
      <button class="opt" data-v="false">✘ Falso</button></div>`;
    const buttons = [...c.body.querySelectorAll(".opt")];
    buttons.forEach(b=>b.addEventListener("click",()=>{
      const val = b.dataset.v === "true";
      const ok = val === item.a;
      buttons.forEach(x=>{
        x.disabled = true;
        const xv = x.dataset.v === "true";
        if(xv === item.a) x.classList.add("ok");
        else if(x===b) x.classList.add("bad");
        else x.classList.add("dim");
      });
      c.done(ok, ok ? "" : "Era " + (item.a ? "verdadero." : "falso."), val ? "Verdadero" : "Falso");
    }));
  },

  /* Escribir la respuesta */
  text(c){
    const {item} = c;
    c.body.innerHTML = `<input class="txt" id="txt" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe aquí..." aria-label="Tu respuesta"><div class="hinttxt" id="hinttxt"></div>`;
    const inp = document.getElementById("txt");
    c.check.hidden = false; c.hint.hidden = false;
    let hinted = false;
    c.hint.addEventListener("click",()=>{
      const s = item.show;
      document.getElementById("hinttxt").textContent = `Pista: empieza por «${s[0]}» y tiene ${s.replace(/[^A-Za-zÁÉÍÓÚáéíóúñÑ0-9]/g,"").length} caracteres.`;
      hinted = true; c.hint.hidden = true; inp.focus();
    });
    function submit(){
      const v = inp.value.trim();
      if(!v){ inp.focus(); return; }
      const ok = item.a.some(x => norm(x) === norm(v));
      inp.disabled = true; inp.classList.add(ok ? "ok" : "bad");
      c.done(ok, ok ? "" : "La respuesta era: " + item.show + ".", v);
    }
    c.check.addEventListener("click", submit);
    inp.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); submit(); } });
    inp.focus({preventScroll:true});
  },

  /* Varias correctas */
  multi(c){
    const {item} = c;
    const opts = shuffle([...item.a, ...item.w]);
    c.body.innerHTML = `<div class="opts">${opts.map(o=>`<button class="opt" aria-pressed="false" data-v="${esc(o)}"><span class="k">☐</span>${esc(o)}</button>`).join("")}</div>`;
    const buttons = [...c.body.querySelectorAll(".opt")];
    buttons.forEach(b=>b.addEventListener("click",()=>{
      const on = !b.classList.contains("sel");
      b.classList.toggle("sel", on);
      b.setAttribute("aria-pressed", on);
      b.querySelector(".k").textContent = on ? "☑" : "☐";
    }));
    c.check.hidden = false;
    c.check.addEventListener("click",()=>{
      let ok = true;
      const picked = buttons.filter(b=>b.classList.contains("sel")).map(b=>b.dataset.v);
      buttons.forEach(b=>{
        const should = item.a.includes(b.dataset.v);
        const picked = b.classList.contains("sel");
        b.disabled = true; b.classList.remove("sel");
        if(should && picked) b.classList.add("ok");
        else if(should && !picked){ b.classList.add("ok","miss"); ok = false; }
        else if(!should && picked){ b.classList.add("bad"); ok = false; }
        else b.classList.add("dim");
      });
      c.done(ok, ok ? "" : "Las correctas eran: " + item.a.join(", ") + ".", picked.length ? picked.join(", ") : "Ninguna");
    });
  },

  /* Ordenar */
  order(c){
    const {item} = c;
    let list;
    do { list = shuffle(item.a); } while(list.every((v,i)=>v===item.a[i]));
    c.body.innerHTML = `<ol class="ord" id="ord">${list.map(v=>`<li data-v="${esc(v)}"><span class="n"></span><span class="t">${esc(v)}</span><span class="mv"><button type="button" data-d="-1" aria-label="Subir ${esc(v)}">▲</button><button type="button" data-d="1" aria-label="Bajar ${esc(v)}">▼</button></span></li>`).join("")}</ol>`;
    const ol = document.getElementById("ord");
    function renumber(){
      [...ol.children].forEach((li,i)=>{
        li.querySelector(".n").textContent = i+1;
        li.querySelector('[data-d="-1"]').disabled = i===0;
        li.querySelector('[data-d="1"]').disabled = i===ol.children.length-1;
      });
    }
    renumber();
    ol.addEventListener("click",e=>{
      const btn = e.target.closest("button[data-d]");
      if(!btn || btn.disabled) return;
      const li = btn.closest("li"); const d = +btn.dataset.d;
      if(d<0 && li.previousElementSibling) ol.insertBefore(li, li.previousElementSibling);
      if(d>0 && li.nextElementSibling) ol.insertBefore(li.nextElementSibling, li);
      renumber();
      const again = li.querySelector(`[data-d="${d}"]`);
      (again && !again.disabled ? again : btn).focus();
    });
    c.check.hidden = false;
    c.check.addEventListener("click",()=>{
      let ok = true;
      const givenOrder = [...ol.children].map(li=>li.dataset.v).join(" → ");
      [...ol.children].forEach((li,i)=>{
        const right = li.dataset.v === item.a[i];
        if(!right) ok = false;
        li.classList.add(right ? "ok" : "bad");
        li.querySelectorAll("button").forEach(b=>b.disabled = true);
      });
      c.done(ok, ok ? "" : "El orden correcto era: " + item.a.join(" → ") + ".", givenOrder);
    });
  },

  /* Relacionar */
  match(c){
    const {item} = c;
    const rights = shuffle(item.pairs.map(p=>p[1]));
    c.body.innerHTML = `<div class="mrows">${item.pairs.map((p,i)=>`
      <div class="mrow" data-i="${i}"><span class="l">${esc(p[0])}</span>
      <select aria-label="Pareja de ${esc(p[0])}"><option value="">Elige...</option>${rights.map(r=>`<option value="${esc(r)}">${esc(r)}</option>`).join("")}</select></div>`).join("")}</div>`;
    const rows = [...c.body.querySelectorAll(".mrow")];
    c.check.hidden = false;
    c.check.addEventListener("click",()=>{
      const empty = rows.find(r=>!r.querySelector("select").value);
      if(empty){ empty.querySelector("select").focus(); return; }
      let ok = true;
      const givenPairs = rows.map(r=>r.querySelector(".l").textContent + " = " + r.querySelector("select").value).join("; ");
      rows.forEach((r,i)=>{
        const sel = r.querySelector("select");
        const right = sel.value === item.pairs[i][1];
        if(!right) ok = false;
        r.classList.add(right ? "ok" : "bad");
        sel.disabled = true;
      });
      c.done(ok, ok ? "" : "Las parejas eran: " + item.pairs.map(p=>p[0]+" = "+p[1]).join("; ") + ".", givenPairs);
    });
  },

  /* Clasificar (también sirve para verdadero/falso múltiple) */
  classify(c){
    const {item} = c;
    c.body.innerHTML = `<div class="mrows">${item.items.map((p,i)=>`
      <div class="mrow" data-i="${i}"><span class="l">${esc(p[0])}</span>
      <span class="seg" role="group" aria-label="${esc(p[0])}">${item.cats.map(k=>`<button type="button" data-v="${esc(k)}" aria-pressed="false">${esc(k)}</button>`).join("")}</span></div>`).join("")}</div>`;
    const rows = [...c.body.querySelectorAll(".mrow")];
    rows.forEach(r=>r.querySelectorAll(".seg button").forEach(b=>b.addEventListener("click",()=>{
      r.querySelectorAll(".seg button").forEach(x=>{ x.classList.remove("sel"); x.setAttribute("aria-pressed","false"); });
      b.classList.add("sel"); b.setAttribute("aria-pressed","true");
    })));
    c.check.hidden = false;
    c.check.addEventListener("click",()=>{
      const empty = rows.find(r=>!r.querySelector(".sel"));
      if(empty){ empty.querySelector(".seg button").focus(); return; }
      let ok = true;
      const givenCls = rows.map(r=>r.querySelector(".l").textContent + " = " + r.querySelector(".sel").dataset.v).join("; ");
      rows.forEach((r,i)=>{
        const right = r.querySelector(".sel").dataset.v === item.items[i][1];
        if(!right) ok = false;
        r.classList.add(right ? "ok" : "bad");
        r.querySelectorAll(".seg button").forEach(b=>b.disabled = true);
      });
      c.done(ok, ok ? "" : "Lo correcto era: " + item.items.map(p=>p[0]+" = "+p[1]).join("; ") + ".", givenCls);
    });
  },

  /* Deslizador numérico */
  slider(c){
    const {item} = c;
    const mid = Math.round((item.min+item.max)/2);
    c.body.innerHTML = `<div class="sl"><div class="slval" id="slval">${mid}</div>
      <input type="range" id="sl" min="${item.min}" max="${item.max}" step="1" value="${mid}" aria-label="Tu respuesta">
      <div class="slends"><span>${item.min}</span><span>${item.max}</span></div></div>`;
    const sl = document.getElementById("sl"), out = document.getElementById("slval");
    sl.addEventListener("input",()=>{ out.textContent = sl.value; });
    c.check.hidden = false;
    c.check.addEventListener("click",()=>{
      const ok = +sl.value === item.a;
      sl.disabled = true; out.classList.add(ok ? "ok" : "bad");
      c.done(ok, ok ? "" : "La respuesta era: " + item.a + ".", sl.value);
    });
  },

  /* Completar huecos con desplegables */
  cloze(c){
    const {item} = c;
    const html = esc(item.text).replace(/\{(\d+)\}/g,(m,n)=>{
      const b = item.blanks[+n];
      return `<select class="gap" data-n="${n}" aria-label="Hueco ${+n+1}"><option value="">____</option>${shuffle(b.o).map(o=>`<option value="${esc(o)}">${esc(o)}</option>`).join("")}</select>`;
    });
    c.body.innerHTML = `<p class="cloze">${html}</p>`;
    const sels = [...c.body.querySelectorAll("select")];
    c.check.hidden = false;
    c.check.addEventListener("click",()=>{
      const empty = sels.find(s=>!s.value);
      if(empty){ empty.focus(); return; }
      let ok = true;
      sels.forEach(s=>{
        const right = s.value === item.blanks[+s.dataset.n].a;
        if(!right) ok = false;
        s.classList.add(right ? "ok" : "bad"); s.disabled = true;
      });
      c.done(ok, ok ? "" : "Las palabras eran: " + item.blanks.map(b=>b.a).join(" y ") + ".", sels.map(s=>s.value).join(" y "));
    });
  },

  /* Letras revueltas */
  scramble(c){
    const {item} = c;
    const letters = item.a.split("");
    let shuffled;
    do { shuffled = shuffle(letters.map((ch,i)=>({ch,i}))); } while(shuffled.map(x=>x.ch).join("") === item.a);
    c.body.innerHTML = `<div class="slots" id="slots" aria-label="Tu palabra"></div><div class="pool" id="pool"></div>`;
    const slots = document.getElementById("slots"), pool = document.getElementById("pool");
    const tiles = shuffled.map(x=>{
      const b = document.createElement("button");
      b.type = "button"; b.className = "tile"; b.textContent = x.ch; b.dataset.i = x.i;
      b.addEventListener("click",()=>{
        if(b.parentNode === pool) slots.appendChild(b);
        else {
          const next = [...pool.children].find(t=>+t.dataset.i > +b.dataset.i);
          pool.insertBefore(b, next || null);
        }
        sync();
      });
      pool.appendChild(b);
      return b;
    });
    c.check.hidden = false; c.check.disabled = true;
    c.hint.hidden = false; c.hint.textContent = "Borrar";
    function sync(){ c.check.disabled = pool.children.length > 0; }
    c.hint.addEventListener("click",()=>{ [...slots.children].forEach(t=>t.click()); });
    c.check.addEventListener("click",()=>{
      const word = [...slots.children].map(t=>t.textContent).join("");
      const ok = word === item.a;
      tiles.forEach(t=>t.disabled = true);
      slots.classList.add(ok ? "ok" : "bad");
      c.done(ok, ok ? "" : "La palabra era: " + item.a + ".", word);
    });
  },

  /* Contrarreloj: opción múltiple con cuenta atrás */
  timed(c){
    const {item} = c;
    const total = (item.sec || 10) * 1000;
    c.body.innerHTML = `<div class="timer" aria-hidden="true"><i id="tbar"></i></div><div id="topts"></div>`;
    const bar = document.getElementById("tbar");
    BUILDERS.mc({item, body:document.getElementById("topts"), done:(ok,d,g)=>{ clearInterval(timerId); c.done(ok,d,g); }});
    const t0 = Date.now();
    timerId = setInterval(()=>{
      const left = Math.max(0, total - (Date.now()-t0));
      bar.style.width = (left/total*100) + "%";
      bar.classList.toggle("low", left < 3000);
      if(left <= 0){
        clearInterval(timerId);
        const btns = [...document.querySelectorAll("#topts .opt")];
        if(btns.some(b=>b.disabled)) return;
        btns.forEach(b=>{ b.disabled = true; b.classList.add(b.dataset.v === item.a ? "ok" : "dim"); });
        c.done(false, "Se acabó el tiempo. La respuesta era: " + item.a + ".", "Sin respuesta (se acabó el tiempo)");
      }
    }, 100);
  }
};
BUILDERS.emoji = BUILDERS.text;

function rank(s){
  const n = order.length;
  if(s===n) return ["¡Rey de los Piratas!","Puntuación perfecta. Roger estaría orgulloso."];
  if(s>=n*0.8) return ["Comandante de la flota","Conoces la Grand Line como la palma de tu mano."];
  if(s>=n*0.55) return ["Pirata veterano","Buen nivel, pero aún quedan tesoros por descubrir."];
  if(s>=n*0.3) return ["Grumete","Estás zarpando. Repasa algunos arcos y vuelve a intentarlo."];
  return ["Civil de East Blue","Toca maratón de One Piece. ¡El mar te espera!"];
}

function correctText(it){
  switch(it.t){
    case "tf": return it.a ? "Verdadero" : "Falso";
    case "text": case "emoji": return it.show;
    case "multi": return it.a.join(", ");
    case "order": return it.a.join(" → ");
    case "match": return it.pairs.map(p=>p[0]+" = "+p[1]).join("; ");
    case "classify": return it.items.map(p=>p[0]+" = "+p[1]).join("; ");
    case "cloze": return it.text.replace(/\{(\d+)\}/g,(m,n)=>it.blanks[+n].a);
    default: return String(it.a);
  }
}
function reviewHTML(i){
  const h = history[i], it = h.item;
  return `<div class="rtop"><span class="ttype">${TYPE_LABEL[it.t]}</span><span class="tag ${it.d}">${LABEL[it.d]}</span><span class="rres ${h.ok?"ok":"bad"}">${h.ok?"✔ Acertada":"✘ Fallada"}</span></div>
    ${it.arc ? `<div class="rarc">Arco: ${esc(it.arc)}</div>` : ""}<div class="rq"><b>${i+1}.</b> ${esc(it.q)}</div>
    ${it.clue ? `<div class="rclue">${esc(it.clue)}</div>` : ""}
    <div class="rline"><b>Tu respuesta:</b> <span class="${h.ok?"gok":"gbad"}">${esc(h.given || "—")}</span></div>
    ${h.ok ? "" : `<div class="rline"><b>Respuesta correcta:</b> <span class="gok">${esc(correctText(it))}</span></div>`}
    <div class="rexp">${esc(it.e)}</div>`;
}

/* Resultados: copia local (respaldo) y ranking compartido */
const SCORE_KEY = "opquiz_scores_v1";
function loadScores(){ try{ return JSON.parse(localStorage.getItem(SCORE_KEY) || "[]"); }catch(e){ return []; } }
function saveScores(list){ try{ localStorage.setItem(SCORE_KEY, JSON.stringify(list)); }catch(e){} }
function sortScores(list){
  return list.sort((x,y)=> (y.score/y.total)-(x.score/x.total) || y.total-x.total || x.ts-y.ts);
}
/* ---------- Ranking compartido (db) ---------- */
let dbRef = null, myId = null;
(async function initCaps(){
  try{
    if(typeof claude === "undefined" || !claude.use) return;
    const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]);
    dbRef = db || null;
    myId = user ? await user.id() : null;
  }catch(e){}
})();
const withTimeout = (p, ms) => Promise.race([p, new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")), ms))]);

async function submitScore(entry, statusEl){
  const say = t => { if(statusEl) statusEl.textContent = t; };
  /* Pequeña espera por si las capacidades aún se están cargando */
  for(let i=0; i<20 && (!dbRef || !myId); i++) await new Promise(r=>setTimeout(r,150));
  if(!dbRef || !myId){ say("Tu resultado se ha guardado solo en este navegador."); return; }
  try{
    const ref = dbRef.collection("ranking").doc(myId);
    const snap = await withTimeout(ref.get(), 10000);
    const mine = {name: entry.name, score: entry.score, total: entry.total, pct: entry.score/entry.total, arcs: entry.arcs, ts: entry.ts};
    const old = snap.exists ? snap.data() : null;
    const better = !old || mine.pct > old.pct || (mine.pct === old.pct && mine.total > old.total);
    if(better){ await withTimeout(ref.set(mine), 10000); say("¡Tu resultado está en el ranking! 🏆"); }
    else if(old.name !== mine.name){ await withTimeout(ref.update({name: mine.name}), 10000); say("Tu mejor resultado sigue en el ranking."); }
    else say("Tu mejor resultado ya estaba en el ranking.");
  }catch(e){
    say(e && e.code === "invalid_argument"
      ? "No se ha podido guardar en el ranking compartido: hace falta permiso de colaborador. Tu resultado queda en este navegador."
      : "No se ha podido guardar en el ranking compartido. Tu resultado queda en este navegador.");
  }
}

async function openRanking(){
  if(document.getElementById("rankmodal")) return;
  const prevFocus = document.activeElement;
  const modal = document.createElement("div");
  modal.className = "modal"; modal.id = "rankmodal";
  modal.setAttribute("role","dialog"); modal.setAttribute("aria-modal","true"); modal.setAttribute("aria-label","Ranking");
  modal.innerHTML = `<div class="modalbox"><h3>🏆 Ranking</h3><p class="modalnote" id="rknote">Cargando...</p><ol class="rklist" id="rklist"></ol>
    <div class="actions"><button type="button" class="btn" id="rkclose">Cerrar</button></div></div>`;
  document.body.appendChild(modal);
  function close(){ document.removeEventListener("keydown", onKey); modal.remove(); if(prevFocus && prevFocus.focus) prevFocus.focus(); }
  function onKey(e){ if(e.key === "Escape") close(); }
  document.addEventListener("keydown", onKey);
  modal.addEventListener("click", e=>{ if(e.target === modal) close(); });
  const closeBtn = document.getElementById("rkclose");
  closeBtn.addEventListener("click", close); closeBtn.focus();

  let rows = [], shared = false;
  if(dbRef){
    try{
      const snap = await withTimeout(dbRef.collection("ranking").orderBy("pct","desc").limit(200).get(), 10000);
      rows = snap.docs.map(d=>({id:d.id, ...d.data()}));
      shared = true;
    }catch(e){}
  }
  if(!shared) rows = loadScores();
  rows = rows.map(r=>({id:r.id, name:String(r.name ?? "").slice(0,22) || "Pirata", score:Number(r.score)||0, total:Number(r.total)||0, arcs:Number(r.arcs)||0, ts:Number(r.ts)||0}))
    .filter(r=>r.total > 0)
    .sort((x,y)=> (y.score/y.total)-(x.score/x.total) || y.total-x.total || x.ts-y.ts);
  if(!document.getElementById("rankmodal")) return;
  const note = document.getElementById("rknote"), list = document.getElementById("rklist");
  note.textContent = !rows.length ? "Todavía no ha terminado nadie. ¡Sé el primero!"
    : shared ? "Mejor resultado de cada persona que ha terminado el quiz."
    : "No se ha podido cargar el ranking compartido: aquí ves los resultados guardados en este navegador.";
  rows.forEach((r,i)=>{
    const li = document.createElement("li");
    if(shared && myId && r.id === myId) li.className = "me";
    const pos = document.createElement("span"); pos.className = "rkpos"; pos.textContent = ["🥇","🥈","🥉"][i] || (i+1) + "º";
    const nm = document.createElement("span"); nm.className = "rkname"; nm.textContent = r.name;
    const right = document.createElement("span"); right.className = "rkright";
    const bo = document.createElement("span"); bo.className = "rkbounty";
    bo.textContent = "฿ " + Math.round(r.score/r.total*3000000000).toLocaleString("es-ES");
    const sc = document.createElement("span"); sc.className = "rkscore";
    sc.textContent = `${r.score} / ${r.total}` + (r.arcs ? ` · ${r.arcs} ${r.arcs===1?"arco":"arcos"}` : "");
    right.append(bo, sc);
    li.append(pos, nm, right); list.appendChild(li);
  });
}
document.getElementById("rankbtn").addEventListener("click", openRanking);

function showResult(){
  moveBoat(order.length);
  const [title, msg] = rank(score);
  const bounty = Math.round(score/order.length*3000000000).toLocaleString("es-ES");
  app.innerHTML = `
    <div class="wanted">
      <div class="big">BUSCADO</div>
      <div class="pname">${esc(playerName)}</div>
      <div class="vm">VIVO O MUERTO</div>
      <div class="frame" aria-hidden="true">
        <svg viewBox="0 0 100 100" width="70%" height="70%">
          <path d="M50 12 C27 12 16 29 18 46 C19 56 26 61 32 64 V74 H68 V64 C74 61 81 56 82 46 C84 29 73 12 50 12Z" fill="#3a2410" opacity=".85"/>
          <circle cx="37" cy="46" r="9" fill="#f1dfb0"/><circle cx="63" cy="46" r="9" fill="#f1dfb0"/>
          <path d="M50 54 L45 64 H55Z" fill="#f1dfb0"/>
          <rect x="39" y="68" width="5" height="9" fill="#f1dfb0"/><rect x="47.5" y="68" width="5" height="9" fill="#f1dfb0"/><rect x="56" y="68" width="5" height="9" fill="#f1dfb0"/>
          <path d="M14 84 L86 92 M86 84 L14 92" stroke="#3a2410" stroke-width="6" stroke-linecap="round" opacity=".85"/>
        </svg>
      </div>
      <div class="rank">${title}</div>
      <div class="msg">${msg}</div>
      <div class="bounty"><small>RECOMPENSA</small>฿ ${bounty}</div>
      <svg class="chest" viewBox="0 0 130 90" aria-hidden="true">
        <path d="M14 42Q14 10 65 10Q116 10 116 42Z" fill="#8a5a2b" stroke="#4d2f14" stroke-width="3"/>
        <rect x="14" y="42" width="102" height="36" rx="3" fill="#a56d36" stroke="#4d2f14" stroke-width="3"/>
        <path d="M36 10V78M94 10V78" stroke="#4d2f14" stroke-width="4"/>
        <rect x="56" y="38" width="18" height="20" rx="3" fill="#e8b32c" stroke="#4d2f14" stroke-width="2"/>
        <circle cx="65" cy="47" r="3" fill="#4d2f14"/>
        <g fill="#e8b32c" stroke="#8a5a0e" stroke-width="1.5"><circle cx="14" cy="82" r="7"/><circle cx="30" cy="85" r="7"/><circle cx="104" cy="84" r="7"/><circle cx="119" cy="80" r="7"/></g>
        <g fill="#5a3a10" font-size="8" font-family="serif" text-anchor="middle"><text x="14" y="85">฿</text><text x="30" y="88">฿</text><text x="104" y="87">฿</text><text x="119" y="83">฿</text></g>
      </svg>
      <div class="score">${score} de ${order.length} retos superados</div>
      <div class="review" aria-label="Resumen de respuestas">
        ${answers.map((ok,i)=>`<button type="button" class="dot ${ok?"ok":"bad"}" data-i="${i}" aria-expanded="false" aria-controls="rev" title="Pregunta ${i+1}: ${ok?"acertada":"fallada"}">${i+1}</button>`).join("")}
      </div>
      <p class="revhint">Toca un número para ver la pregunta y tu respuesta.</p>
      <div class="rev" id="rev" hidden aria-live="polite"></div>
      <p class="savestatus" id="savestatus" aria-live="polite"></p>
      <button class="btn ghost" id="rename">Cambiar nombre</button>
      <button class="btn ghost" id="rearcs">Cambiar arcos</button>
      <button class="btn" id="again">Zarpar de nuevo</button>
    </div>`;
  const entry = {name: playerName, score, total: order.length, arcs: selectedArcs.size, ts: Date.now()};
  const scores = sortScores([...loadScores(), entry]).slice(0, 20);
  saveScores(scores);
  submitScore(entry, document.getElementById("savestatus"));
  const rev = document.getElementById("rev");
  const dots = [...app.querySelectorAll(".dot")];
  let openI = -1;
  dots.forEach(d=>d.addEventListener("click",()=>{
    const i = +d.dataset.i;
    if(openI === i){ rev.hidden = true; openI = -1; dots.forEach(x=>{ x.classList.remove("active"); x.setAttribute("aria-expanded","false"); }); return; }
    openI = i;
    dots.forEach(x=>{ const on = x===d; x.classList.toggle("active",on); x.setAttribute("aria-expanded",on); });
    rev.innerHTML = reviewHTML(i); rev.hidden = false;
  }));
  document.getElementById("again").addEventListener("click", begin);
  document.getElementById("rename").addEventListener("click", intro);
  document.getElementById("rearcs").addEventListener("click", arcsScreen);
}

window.addEventListener("resize",()=>{ if(order) moveBoat(idx); });
intro();
