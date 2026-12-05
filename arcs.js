/* 150 preguntas: 5 por arco del anime (30 arcos). Cada partida elige 50 al azar. */
const mk = (arc,d,q,a,w,e) => ({arc,d,t:"mc",q,a,w,e});
const tf = (arc,d,q,a,e) => ({arc,d,t:"tf",q,a,e});
const tx = (arc,d,q,a,show,e) => ({arc,d,t:"text",q,a,show,e});

const ARC_QUESTIONS = [
  /* 1. Romance Dawn */
  mk("Romance Dawn","facil","¿Qué pierde Shanks al salvar a Luffy de un Rey del Mar?","Un brazo",["Un ojo","Una pierna","Su sombrero"],"Shanks pierde su brazo izquierdo para proteger a Luffy."),
  mk("Romance Dawn","facil","¿Qué banda pirata visita el pueblo Foosha cuando Luffy es niño?","Los Piratas del Pelirrojo",["Los Piratas de Barbablanca","Los Piratas de Buggy","Los Piratas de Alvida"],"Luffy conoce a Shanks y a su tripulación en el bar de Makino."),
  mk("Romance Dawn","media","¿Cómo se llama el joven que trabaja para Alvida y acaba siendo amigo de Luffy?","Coby",["Helmeppo","Morgan","Higuma"],"Coby sueña con unirse a la Marina y llegar a ser un gran marine."),
  tf("Romance Dawn","facil","Luffy comió la Gomu Gomu no Mi sin saber qué era.",true,"Se la comió a escondidas y, a cambio, perdió la capacidad de nadar."),
  tx("Romance Dawn","media","¿Cómo se llama la capitana pirata que Luffy derrota al zarpar y que comió la Sube Sube no Mi? Escribe su nombre.",["Alvida"],"Alvida","Alvida quería ser la mujer más bella del mar."),

  /* 2. Orange Town */
  mk("Orange Town","facil","¿Qué Fruta del Diablo comió Buggy?","Bara Bara no Mi",["Gomu Gomu no Mi","Hana Hana no Mi","Sube Sube no Mi"],"Le permite separar su cuerpo en trozos que pueden flotar."),
  tf("Orange Town","facil","Buggy puede separar su cuerpo en partes que flotan.",true,"Por eso los cortes de espada no le hacen daño."),
  tx("Orange Town","media","¿Cómo se llama el acróbata de la banda de Buggy que lucha sobre un monociclo? Escribe su nombre.",["Cabaji"],"Cabaji","Cabaji usa una espada y un monociclo."),
  mk("Orange Town","media","¿Cómo se llama el perro que protege la tienda de mascotas del pueblo?","Chouchou",["Pochi","Rex","Lassie"],"Luffy y Zoro lo defienden de los piratas de Buggy."),
  mk("Orange Town","dificil","¿Cómo se llama el alcalde de Orange Town?","Boodle",["Morgan","Zeff","Iceburg"],"Boodle intenta proteger su pueblo de los piratas de Buggy."),

  /* 3. Syrup Village */
  mk("Syrup Village","media","¿Qué nombre falso usa el mayordomo de Kaya?","Klahadore",["Merry","Kuro","Jango"],"Klahadore es en realidad el Capitán Kuro."),
  mk("Syrup Village","media","¿Cómo se llama la banda pirata del Capitán Kuro?","Los Piratas del Gato Negro",["Los Piratas del Sol","Los Piratas Buggy","Los Piratas Krieg"],"Kuro planeaba robar la fortuna de Kaya."),
  mk("Syrup Village","facil","¿Qué regalo hace Kaya a los Sombrero de Paja?","Un barco, el Going Merry",["Un mapa del mundo","Un tesoro de oro","Una espada famosa"],"El Going Merry sería su primer barco."),
  tf("Syrup Village","facil","Usopp es hijo de Yasopp, uno de los Piratas del Pelirrojo.",true,"Yasopp es el francotirador de los Piratas del Pelirrojo."),
  tx("Syrup Village","media","¿Cómo se llama el pueblo donde viven Usopp y Kaya?",["Syrup","Pueblo Syrup","Syrup Village"],"Syrup","Allí empieza la aventura de Usopp con Luffy."),

  /* 4. Baratie */
  mk("Baratie","facil","¿Quién es el dueño del restaurante flotante Baratie?","Zeff",["Sanji","Gin","Kuro"],"Zeff, apodado Pie Rojo, fue pirata y es el mentor de Sanji."),
  mk("Baratie","media","¿Qué pirata lidera una enorme flota y llega hambriento al Baratie?","Don Krieg",["Arlong","Buggy","Foxy"],"Don Krieg quería robar el barco del Baratie."),
  tx("Baratie","media","¿Cómo se llama el mejor espadachín del mundo al que Zoro desafía en el Baratie? Escribe su nombre completo.",["Dracule Mihawk"],"Dracule Mihawk","Mihawk, apodado Ojos de Halcón, derrota a Zoro."),
  mk("Baratie","dificil","¿Qué hizo Zeff con su pierna cuando se quedó atrapado con Sanji en una roca?","Se la comió para sobrevivir",["La vendió por comida","La perdió en una batalla","La cambió por un barco"],"Zeff se sacrificó para que Sanji viviera."),
  mk("Baratie","facil","¿Qué decide Sanji al terminar el arco?","Unirse a los Sombrero de Paja",["Quedarse en el Baratie","Unirse a la Marina","Viajar solo"],"Zeff le deja marchar para que cumpla su sueño."),

  /* 5. Arlong Park */
  mk("Arlong Park","facil","¿Quién crió a Nami y a Nojiko?","Bell-mère",["Genzo","Arlong","Nojiko"],"Bell-mère era una antigua marine que adoptó a las dos niñas."),
  mk("Arlong Park","media","¿De qué especie de pez es Arlong?","Tiburón sierra",["Tiburón ballena","Pez espada","Tiburón martillo"],"Arlong es un hombre-pez de la especie tiburón sierra."),
  tx("Arlong Park","media","¿Cómo se llama el pueblo de Nami?",["Cocoyasi","Pueblo Cocoyasi","Villa Cocoyasi"],"Cocoyasi","Arlong dominaba el pueblo de Cocoyasi."),
  mk("Arlong Park","media","¿Qué hace Luffy cuando Nami le pide ayuda?","Le pone su sombrero de paja",["Le da su espada","Le da dinero","Le canta una canción"],"Con ese gesto le dice que cuenta con él."),
  mk("Arlong Park","dificil","¿Cuántos berries necesitaba Nami para comprar su pueblo a Arlong?","100 millones",["10 millones","500 millones","1.000 millones"],"Nami robaba tesoros para reunir esa cantidad."),

  /* 6. Loguetown */
  mk("Loguetown","media","¿Qué capitán de la Marina persigue a Luffy en Loguetown?","Smoker",["Garp","Coby","Hina"],"Smoker se convertiría en uno de los rivales más constantes de Luffy."),
  mk("Loguetown","media","¿Qué Fruta del Diablo posee Smoker?","Moku Moku no Mi",["Mera Mera no Mi","Hie Hie no Mi","Suna Suna no Mi"],"Convierte su cuerpo en humo."),
  mk("Loguetown","media","¿Qué sable nuevo consigue Zoro en Loguetown?","Sandai Kitetsu",["Shusui","Enma","Shigure"],"Zoro lo elige pese a su fama de espada maldita."),
  tx("Loguetown","media","¿Cómo se llama la marine que se parece mucho a Kuina, la amiga de infancia de Zoro?",["Tashigi"],"Tashigi","Tashigi persigue espadas legendarias."),
  tf("Loguetown","facil","Gol D. Roger fue ejecutado en Loguetown.",true,"Sus últimas palabras inspiraron la Gran Era de los Piratas."),

  /* 7. Reverse Mountain */
  mk("Reverse Mountain","facil","¿Cómo se llama la ballena gigante que vive en el Cabo Gemelo?","Laboon",["Moby Dick","Zunesha","Noah"],"Laboon espera a los Piratas de Rumbar, que lo dejaron allí."),
  mk("Reverse Mountain","media","¿Quién cuida el faro del Cabo Gemelo y atiende a Laboon?","Crocus",["Hiluluk","Kureha","Zeff"],"El doctor Crocus lleva allí muchos años."),
  mk("Reverse Mountain","media","¿De qué organización secreta son miembros Mr. 9 y la Srta. Miércoles?","Baroque Works",["La Marina","Cipher Pol","Los Piratas del Sol"],"Es la organización liderada por Crocodile."),
  mk("Reverse Mountain","media","¿Quién se oculta bajo el nombre de Srta. Miércoles?","Nefertari Vivi",["Nico Robin","Nami","Boa Hancock"],"Vivi es la princesa de Alabasta."),
  tf("Reverse Mountain","dificil","Los Piratas de Rumbar prometieron a Laboon que volverían a por él.",true,"Laboon lleva años golpeando la Línea Roja esperándolos."),

  /* 8. Whisky Peak */
  mk("Whisky Peak","media","¿Qué ciudad aparentemente pacífica es en realidad un nido de cazarrecompensas?","Whisky Peak",["Little Garden","Drum Island","Jaya"],"Los habitantes atacan a los piratas que llegan."),
  mk("Whisky Peak","facil","¿Quién derrota a cientos de cazarrecompensas en Whisky Peak?","Zoro",["Sanji","Usopp","Nami"],"Zoro lo hace mientras sus compañeros duermen."),
  mk("Whisky Peak","dificil","¿Qué Fruta del Diablo posee Mr. 5?","Bomu Bomu no Mi",["Bara Bara no Mi","Doru Doru no Mi","Moku Moku no Mi"],"Puede hacer explotar partes de su cuerpo."),
  tf("Whisky Peak","media","Vivi y el pato Carue se unen al viaje de los Sombrero de Paja desde Whisky Peak.",true,"Vivi quiere llegar a Alabasta para detener a Crocodile."),
  tx("Whisky Peak","media","¿Cómo se llama el pato gigante que acompaña a Vivi? Escribe su nombre.",["Carue"],"Carue","Carue es una mascota muy veloz."),

  /* 9. Little Garden */
  mk("Little Garden","facil","¿Qué raza son Dorry y Brogy?","Gigantes",["Hombres-pez","Visones","Zombis"],"Son gigantes del pueblo de Elbaf."),
  mk("Little Garden","media","¿Qué Fruta del Diablo tiene Mr. 3?","Doru Doru no Mi",["Bomu Bomu no Mi","Moku Moku no Mi","Mero Mero no Mi"],"Le permite crear y controlar cera."),
  mk("Little Garden","media","¿Cuánto tiempo llevaban luchando Dorry y Brogy?","100 años",["10 años","50 años","200 años"],"Su duelo sigue en pie hasta la llegada de Luffy y sus amigos."),
  tf("Little Garden","facil","Little Garden es una isla de aspecto prehistórico.",true,"Está llena de dinosaurios y vegetación gigantesca."),
  mk("Little Garden","media","¿Qué le pasa a Nami al final del arco?","Cae enferma",["Se pierde","Es capturada","Pierde su mapa"],"Su fiebre obliga a buscar un médico y lleva a la tripulación a Drum."),

  /* 10. Drum Island */
  mk("Drum Island","facil","¿Quién fue el médico que enseñó a Chopper?","Hiluluk",["Kureha","Crocus","Wapol"],"El doctor Hiluluk es el modelo de Chopper."),
  mk("Drum Island","media","¿Cómo se llama la doctora de Drum que cuida a Chopper?","Kureha",["Chopper","Dalton","Crocus"],"Kureha, la Doctora, tiene fama de ser dura pero justa."),
  mk("Drum Island","media","¿Qué Fruta del Diablo tiene Wapol?","Baku Baku no Mi",["Doru Doru no Mi","Moku Moku no Mi","Mera Mera no Mi"],"Le permite fusionar lo que come con su cuerpo."),
  tf("Drum Island","facil","Chopper se une a los Sombrero de Paja al final del arco.",true,"Luffy le invita a ir con ellos."),
  mk("Drum Island","dificil","¿Cuál es la recompensa inicial de Chopper?","50 berries",["5.000 berries","500 berries","1 millón de berries"],"Es una recompensa tan baja porque lo ven como una mascota."),

  /* 11. Alabasta */
  mk("Alabasta","media","¿Qué Fruta del Diablo tiene Crocodile?","Suna Suna no Mi",["Moku Moku no Mi","Mera Mera no Mi","Hie Hie no Mi"],"Le permite convertir su cuerpo en arena."),
  mk("Alabasta","media","¿Cuál es la capital de Alabasta?","Alubarna",["Nanohana","Yuba","Rainbase"],"Es la ciudad del palacio real."),
  mk("Alabasta","dificil","¿Qué Arma Ancestral busca Crocodile en Alabasta?","Pluton",["Poseidón","Urano","Excalibur"],"Pluton es un barco de guerra legendario y Crocodile busca sus planos."),
  tf("Alabasta","media","Ace aparece en Alabasta persiguiendo a Barbanegra.",true,"Ace reaparece en la historia en este arco."),
  { arc:"Alabasta", d:"dificil", t:"multi", q:"¿Cuáles de estos personajes pertenecen a Baroque Works?", a:["Crocodile","Nico Robin","Bon Clay"], w:["Smoker","Buggy","Arlong"], e:"Crocodile es Mr. 0, Robin es la Srta. Domingo y Bon Clay es Mr. 2." },

  /* 12. Jaya */
  mk("Jaya","media","¿Quién es Bellamy?","La Hiena",["El Tigre","El Lobo","El León"],"Bellamy se burla de los sueños de Luffy."),
  mk("Jaya","media","¿Quién es el explorador que busca Skypiea en Jaya?","Montblanc Cricket",["Montblanc Noland","Gan Fall","Wiper"],"Cricket es descendiente de Noland."),
  mk("Jaya","dificil","¿Cómo se llamaba el explorador cuya historia dio origen a la leyenda de la ciudad de oro?","Montblanc Noland",["Montblanc Cricket","Gol D. Roger","Kuma"],"Su historia es la base de la leyenda de la isla en el cielo."),
  mk("Jaya","dificil","¿Qué Fruta del Diablo posee Bellamy?","Bane Bane no Mi",["Bara Bara no Mi","Gomu Gomu no Mi","Mero Mero no Mi"],"Su cuerpo puede convertirse en un muelle."),
  tf("Jaya","media","Luffy golpea a Bellamy por burlarse de los sueños de los demás.",true,"Luffy lo derrota de un solo golpe."),

  /* 13. Skypiea */
  mk("Skypiea","media","¿Qué Fruta del Diablo tiene Enel?","Goro Goro no Mi",["Mera Mera no Mi","Pika Pika no Mi","Moku Moku no Mi"],"Es una Logia que da control sobre el rayo."),
  mk("Skypiea","media","¿Cómo se llama el guerrero de Shandia que odia a los habitantes de Skypiea?","Wiper",["Gan Fall","Enel","Pierre"],"Wiper lucha por recuperar la tierra de su pueblo."),
  mk("Skypiea","media","¿Cómo se llama la ciudad de oro legendaria?","Shandora",["Raftel","Ohara","Alubarna"],"Es la ciudad de la que habla la leyenda."),
  mk("Skypiea","dificil","¿Qué campana suena al final del arco?","La Campana de Oro de Shandora",["La Campana de Jaya","La Campana de Skypiea","La Campana del Faro"],"Luffy la hace sonar y su sonido llega a todos."),
  { arc:"Skypiea", d:"facil", t:"emoji", q:"Adivina el personaje a partir de las pistas. Escribe su nombre completo.", clue:"⚡👑☁️", a:["Enel"], show:"Enel", e:"Enel se autoproclama Dios de Skypiea." },

  /* 14. Long Ring Long Land */
  mk("Long Ring Long Land","media","¿Qué es el Davy Back Fight?","Una competición de juegos entre piratas",["Un torneo de artes marciales","Un banquete oficial","Una carrera de barcos de la Marina"],"El ganador puede quedarse con una parte de la tripulación rival."),
  mk("Long Ring Long Land","media","¿Qué Fruta del Diablo tiene Foxy?","Noro Noro no Mi",["Bara Bara no Mi","Gomu Gomu no Mi","Sube Sube no Mi"],"Dispara un rayo que ralentiza lo que toca."),
  mk("Long Ring Long Land","facil","¿Cómo se apoda a Foxy?","El Zorro Plateado",["El Hombre Zorro","El Zorro Negro","El Gran Zorro"],"Foxy es el capitán de los Piratas de Foxy."),
  tf("Long Ring Long Land","media","El ganador de un Davy Back Fight puede quitarle la bandera pirata al perdedor.",true,"Es una de las reglas de esta competición."),
  mk("Long Ring Long Land","dificil","¿Cuál es la primera competición del Davy Back Fight?","Donut Race",["Groggy Ring","Combat","Torneo de lanzamiento"],"Es una carrera de barcos."),

  /* 15. Water 7 */
  mk("Water 7","facil","¿Quién es el alcalde de Water 7 y presidente de Galley-La?","Iceburg",["Franky","Paulie","Kokoro"],"Iceburg es el aprendiz de Tom."),
  mk("Water 7","media","¿Quién es el carpintero cyborg de Water 7?","Franky",["Paulie","Zambai","Iceburg"],"Franky se une más tarde a los Sombrero de Paja."),
  mk("Water 7","media","¿Con quién se pelea Luffy en Water 7 por haber dejado la tripulación?","Usopp",["Zoro","Nami","Sanji"],"Usopp se va tras una discusión sobre el Going Merry."),
  mk("Water 7","media","¿Qué organización secreta aparece en Water 7?","CP9",["Baroque Works","La Marina","Los Piratas del Sol"],"CP9 trabaja para el Gobierno Mundial."),
  tx("Water 7","dificil","¿Cómo se llama el líder más fuerte de CP9? Escribe su nombre completo.",["Rob Lucci"],"Rob Lucci","Lucci usa la Neko Neko no Mi, Modelo Leopardo."),

  /* 16. Enies Lobby */
  mk("Enies Lobby","media","¿Quién dirige CP9 en Enies Lobby?","Spandam",["Lucci","Blueno","Kaku"],"Spandam es el jefe de CP9 y secuestra a Robin."),
  mk("Enies Lobby","media","¿Qué técnica nueva usa Luffy en Enies Lobby inflando sus huesos?","Gear Third",["Gear Second","Gear Fifth","Gear Fourth"],"Con ella agranda sus puños."),
  mk("Enies Lobby","facil","¿Con qué alias reaparece Usopp para ayudar a rescatar a Robin?","Sogeking",["Capitán Usopp","Rey de los Mentirosos","El Francotirador"],"Usopp se pone una máscara para ocultar su identidad."),
  tf("Enies Lobby","media","Robin grita que quiere vivir y pide ser rescatada.",true,"Es una de las escenas más emotivas del arco."),
  mk("Enies Lobby","dificil","¿Qué ataque ordena Spandam sobre Enies Lobby?","Buster Call",["Operación Cipher","Orden Pluton","Golpe Gear"],"El Buster Call destruye todo el lugar."),

  /* 17. Thriller Bark */
  mk("Thriller Bark","media","¿Quién es el dueño de Thriller Bark?","Gecko Moria",["Kuma","Perona","Absalom"],"Moria es uno de los Shichibukai."),
  mk("Thriller Bark","media","¿Qué Fruta del Diablo tiene Moria?","Kage Kage no Mi",["Horo Horo no Mi","Doru Doru no Mi","Moku Moku no Mi"],"Le permite controlar sombras."),
  mk("Thriller Bark","dificil","¿Qué Fruta del Diablo tiene Perona?","Horo Horo no Mi",["Kage Kage no Mi","Mero Mero no Mi","Suke Suke no Mi"],"Crea fantasmas que quitan las ganas de vivir."),
  mk("Thriller Bark","facil","¿Qué roba Moria a sus víctimas?","Su sombra",["Su espada","Su voz","Su dinero"],"Después coloca la sombra en un cadáver para crear zombis."),
  tx("Thriller Bark","dificil","¿Cómo se llama el zombi gigante que Moria quiere dominar? Escribe su nombre.",["Oars"],"Oars","Oars fue un pirata gigante muerto hace años."),

  /* 18. Sabaody Archipelago */
  mk("Sabaody Archipelago","media","¿A quién golpea Luffy en Sabaody, provocando la llegada de un almirante?","A un Dragón Celestial",["A Rayleigh","A Smoker","A Kuma"],"Los Dragones Celestiales son intocables para el Gobierno Mundial."),
  mk("Sabaody Archipelago","media","¿Qué almirante llega a Sabaody?","Kizaru",["Akainu","Aokiji","Fujitora"],"Kizaru es un almirante con la Pika Pika no Mi."),
  mk("Sabaody Archipelago","media","¿Cómo se llama al grupo de novatos con recompensas muy altas?","La Peor Generación",["Los Siete Corsarios","Los Cuatro Emperadores","Los Piratas del Sol"],"Luffy, Law y Kidd forman parte de ella."),
  mk("Sabaody Archipelago","dificil","¿Qué hace Kuma con los Sombrero de Paja?","Los dispersa por el mundo",["Los captura","Los entrena","Los encierra"],"Usa su fruta para mandarlos lejos."),
  tf("Sabaody Archipelago","media","Silvers Rayleigh, antiguo vicecapitán de Gol D. Roger, vive en Sabaody.",true,"Rayleigh aparece junto a Shakky en su bar."),

  /* 19. Amazon Lily */
  mk("Amazon Lily","facil","¿Quién es la emperatriz de Amazon Lily?","Boa Hancock",["Nami","Robin","Vivi"],"Hancock es una de las Siete Grandes Corsarias."),
  mk("Amazon Lily","media","¿Qué Fruta del Diablo tiene Boa Hancock?","Mero Mero no Mi",["Hana Hana no Mi","Moku Moku no Mi","Horo Horo no Mi"],"Convierte en piedra a quienes sienten atracción por ella."),
  tf("Amazon Lily","facil","En Amazon Lily solo viven mujeres.",true,"Los hombres no pueden pisar la isla."),
  mk("Amazon Lily","media","¿Cómo se llaman las hermanas de Hancock?","Sandersonia y Marigold",["Nami y Nojiko","Vivi y Kaya","Conis y Pagaya"],"Las tres son las Kuja."),
  { arc:"Amazon Lily", d:"dificil", t:"scramble", q:"Ordena las letras: la emperatriz pirata de Amazon Lily.", a:"HANCOCK", e:"Boa Hancock gobierna la isla de las Kuja." },

  /* 20. Impel Down */
  mk("Impel Down","media","¿Quién es el alcaide de Impel Down?","Magellan",["Hannyabal","Sadi","Shiryu"],"Magellan es el director de Impel Down y su veneno es letal."),
  mk("Impel Down","media","¿Qué Fruta del Diablo posee Magellan?","Doku Doku no Mi",["Bane Bane no Mi","Baku Baku no Mi","Gasu Gasu no Mi"],"Le permite crear y controlar veneno."),
  mk("Impel Down","media","¿Quién es la reina de los okamas que ayuda a Luffy?","Emporio Ivankov",["Bon Clay","Hancock","Magellan"],"Ivankov es el líder revolucionario con poderes hormonales."),
  { arc:"Impel Down", d:"dificil", t:"slider", q:"¿Cuántos niveles principales tiene Impel Down?", min:1, max:10, a:6, e:"Los niveles van del 1 al 6." },
  tf("Impel Down","dificil","Jinbe escapa de Impel Down junto a Luffy.",true,"Jinbe estaba preso por no obedecer una orden."),

  /* 21. Marineford */
  mk("Marineford","facil","¿Por qué se desata la guerra de Marineford?","Para ejecutar a Ace",["Para capturar a Luffy","Para destruir Impel Down","Para encontrar el One Piece"],"Barbablanca llega a salvar a Ace."),
  { arc:"Marineford", d:"media", t:"timed", sec:10, q:"¡Relámpago! ¿Quién mata a Ace?", a:"Akainu", w:["Aokiji","Kizaru","Smoker"], e:"Ace muere protegiendo a Luffy." },
  mk("Marineford","media","¿Quién llega al final de la guerra y la detiene?","Shanks",["Dragon","Garp","Buggy"],"Shanks ordena a todos que paren la guerra."),
  mk("Marineford","media","¿Quién apuñala a Barbablanca por la espalda?","Squard",["Akainu","Teach","Vista"],"Squard traiciona a su capitán."),
  tx("Marineford","dificil","Escribe el nombre completo de Barbablanca.",["Edward Newgate"],"Edward Newgate","Era conocido como el hombre más fuerte del mundo."),

  /* 22. Post-War */
  mk("Post-War","media","¿Dónde entrena Luffy dos años con Rayleigh?","Rusukaina",["Amazon Lily","Sabaody","Zou"],"Entrena Haki en esa isla."),
  mk("Post-War","media","¿Qué almirante renuncia tras la guerra?","Aokiji",["Kizaru","Akainu","Fujitora"],"Aokiji, Kuzan, deja la Marina."),
  mk("Post-War","media","¿Quién es nombrado Almirante de Flota?","Akainu",["Aokiji","Kizaru","Garp"],"Sakazuki toma el cargo de Sengoku."),
  mk("Post-War","facil","¿Qué aprende Luffy con Rayleigh?","Haki",["Rokushiki","Karate Gyojin","Santoryu"],"El Haki le permite fortalecer su poder."),
  mk("Post-War","dificil","¿Qué hace Jinbe para salvar a Luffy tras la guerra?","Le da sangre",["Le da una fruta","Le da un barco","Le da un mapa"],"Jinbe le dona sangre para salvarle la vida."),

  /* 23. Fish-Man Island */
  mk("Fish-Man Island","facil","¿Cómo se llama la princesa sirena de la Isla Gyojin?","Shirahoshi",["Camie","Otohime","Vivi"],"Shirahoshi es muy grande y llorona."),
  mk("Fish-Man Island","media","¿Qué Arma Ancestral es Shirahoshi?","Poseidón",["Pluton","Urano","Atlas"],"Puede llamar a los Reyes del Mar."),
  mk("Fish-Man Island","media","¿Cómo se llama el antagonista que lidera a los Nuevos Piratas Gyojin?","Hody Jones",["Arlong","Vander Decken","Fisher Tiger"],"Hody odia a los humanos."),
  mk("Fish-Man Island","media","¿Cómo se llama la gigantesca nave enterrada en la isla?","Noah",["Thousand Sunny","Going Merry","Moby Dick"],"Noah puede llevar a toda la isla a la superficie."),
  tx("Fish-Man Island","dificil","¿A cuántos metros bajo el mar se encuentra la Isla Gyojin? Escribe la cifra.",["10000","10.000","10 mil"],"10.000","La isla está a 10.000 metros de profundidad."),

  /* 24. Punk Hazard */
  mk("Punk Hazard","facil","¿Qué isla está dividida entre fuego y hielo?","Punk Hazard",["Dressrosa","Zou","Wano"],"Se debe a una pelea de dos almirantes."),
  mk("Punk Hazard","media","¿Qué alianza forma Luffy en Punk Hazard?","Con Law",["Con Kid","Con Smoker","Con Doflamingo"],"Luffy y Law forman una alianza."),
  mk("Punk Hazard","media","¿Quién es el científico que crea la droga?","Caesar Clown",["Vegapunk","Hiluluk","Kureha"],"Caesar es un científico que usa a niños de sujetos."),
  mk("Punk Hazard","media","¿Quién es Kin'emon?","Un samurái de Wano",["Un marine","Un mink","Un científico"],"Kin'emon viaja con su hijo Momonosuke."),
  mk("Punk Hazard","dificil","¿Qué Fruta del Diablo tiene Caesar Clown?","Gasu Gasu no Mi",["Doku Doku no Mi","Moku Moku no Mi","Mera Mera no Mi"],"Le permite crear y controlar gas."),

  /* 25. Dressrosa */
  mk("Dressrosa","facil","¿Quién es el rey de Dressrosa?","Donquixote Doflamingo",["Rebecca","Kyros","Fujitora"],"Doflamingo gobierna Dressrosa en secreto."),
  mk("Dressrosa","media","¿Qué premio busca Luffy en el Colosseum?","La Mera Mera no Mi",["La Gomu Gomu no Mi","El One Piece","Un barco"],"Era la fruta de Ace."),
  mk("Dressrosa","media","¿Cómo se llama el hermano de Doflamingo que protegió a Law?","Rosinante (Corazón)",["Sengoku","Kyros","Diamante"],"Rosinante se sacrificó por Law."),
  { arc:"Dressrosa", d:"dificil", t:"match", q:"Relaciona a cada personaje con su Fruta del Diablo.", pairs:[["Doflamingo","Ito Ito no Mi"],["Sabo","Mera Mera no Mi"],["Trafalgar Law","Ope Ope no Mi"],["Bartolomeo","Bari Bari no Mi"]], e:"Cada una tiene una habilidad muy distinta." },
  { arc:"Dressrosa", d:"dificil", t:"scramble", q:"Ordena las letras: el rey malvado de Dressrosa.", a:"DOFLAMINGO", e:"Donquixote Doflamingo es un Shichibukai." },

  /* 26. Zou */
  mk("Zou","media","¿Qué es Zou?","Un elefante gigante",["Una isla volcánica","Un barco enorme","Una ciudad submarina"],"La isla está sobre la espalda de Zunesha."),
  mk("Zou","media","¿Cómo se llama a la tribu de personas con rasgos animales?","Mink",["Gyojin","Gigantes","Okama"],"Los Mink viven en Zou."),
  mk("Zou","media","¿Qué animal es Bepo, de los Piratas Heart?","Un oso polar",["Un lobo","Un zorro","Un conejo"],"Bepo es un oso mink."),
  tx("Zou","facil","¿Cómo se llama la mink coneja que se une a los Sombrero de Paja? Escribe su nombre.",["Carrot"],"Carrot","Carrot admira a Luffy."),
  mk("Zou","dificil","¿Qué dos mink gobiernan alternándose entre el día y la noche?","Inuarashi y Nekomamushi",["Pedro y Carrot","Wanda y Pekoms","Bepo y Raizo"],"Son dos rivales que se alternan."),

  /* 27. Whole Cake Island */
  mk("Whole Cake Island","facil","¿Quién es la Emperatriz de Whole Cake Island?","Big Mom",["Hancock","Hina","Kureha"],"Big Mom es una de los Cuatro Emperadores (Yonko)."),
  mk("Whole Cake Island","media","¿Con quién debe casarse Sanji?","Charlotte Pudding",["Boa Hancock","Charlotte Smoothie","Vivi"],"Es un matrimonio arreglado."),
  mk("Whole Cake Island","media","¿Qué Fruta del Diablo tiene Big Mom?","Soru Soru no Mi",["Mero Mero no Mi","Hana Hana no Mi","Baku Baku no Mi"],"Le permite sacar y manipular almas."),
  mk("Whole Cake Island","media","¿Qué hijo de Big Mom es considerado su mejor general?","Charlotte Katakuri",["Charlotte Cracker","Charlotte Smoothie","Charlotte Perospero"],"Katakuri tiene la Mochi Mochi no Mi."),
  mk("Whole Cake Island","dificil","¿A qué familia pertenece Sanji?","Vinsmoke (Germa 66)",["Charlotte","Donquixote","Kozuki"],"Sanji huyó de su familia."),

  /* 28. Levely (Reverie) */
  mk("Levely (Reverie)","media","¿Qué es el Reverie?","Una reunión de los reyes del mundo",["Un torneo de piratas","Un tipo de espada","Una isla del cielo"],"Se celebra en Mary Geoise."),
  mk("Levely (Reverie)","media","¿Dónde se celebra el Reverie?","En Mary Geoise",["En Marineford","En Sabaody","En Wano"],"Mary Geoise está en la Línea Roja."),
  mk("Levely (Reverie)","dificil","¿Cómo se llama el grupo de cinco ancianos que gobiernan junto al Gobierno Mundial?","Gorosei",["Shichibukai","Almirantes","Yonko"],"Los Gorosei son los máximos dirigentes."),
  tf("Levely (Reverie)","media","Vivi acude al Reverie.",true,"Representa a su reino."),
  mk("Levely (Reverie)","dificil","¿Quién ocupa el Trono Vacío?","Imu",["Garp","Sengoku","Akainu"],"Imu es el gobernante supremo."),

  /* 29. Wano */
  mk("Wano","media","¿Quién fue hervido vivo por Kaido y Orochi?","Kozuki Oden",["Kin'emon","Momonosuke","Zoro"],"Oden fue el señor de Kuri."),
  mk("Wano","media","¿Quién es la hija de Kaido?","Yamato",["Tama","Hiyori","Komurasaki"],"Yamato admira a Oden."),
  mk("Wano","media","¿Cómo se llama la espada de Zoro que se hace famosa en Wano?","Enma",["Shusui","Wado Ichimonji","Sandai Kitetsu"],"Enma fue la espada de Oden."),
  { arc:"Wano", d:"dificil", t:"match", q:"Relaciona a cada personaje con su Fruta del Diablo.", pairs:[["Kaido","Uo Uo no Mi"],["Big Mom","Soru Soru no Mi"],["Eustass Kid","Jiki Jiki no Mi"],["Orochi","Hebi Hebi no Mi"]], e:"Todas son frutas muy poderosas." },
  mk("Wano","media","¿Cuál es la capital de Wano?","La Capital de las Flores",["Onigashima","Kuri","Ebisu"],"Allí vive el shōgun."),

  /* 30. Egghead */
  mk("Egghead","facil","¿Cómo se conoce a Egghead?","La isla del futuro",["La isla del pasado","La isla de fuego","La isla del cielo"],"Egghead es la isla donde vive Vegapunk."),
  mk("Egghead","media","¿Quién es el científico que vive en Egghead?","Vegapunk",["Caesar Clown","Hiluluk","Kureha"],"Vegapunk es el mayor científico del mundo."),
  mk("Egghead","media","¿Qué cargo tiene Vegapunk?","Científico jefe del Gobierno Mundial",["Almirante","Shichibukai","Revolucionario"],"Vegapunk trabaja para el Gobierno Mundial."),
  mk("Egghead","dificil","¿Qué almirante llega a Egghead?","Kizaru",["Akainu","Aokiji","Fujitora"],"Kizaru acude a la isla."),
  tf("Egghead","media","Los Sombrero de Paja llegan a Egghead tras Wano.",true,"Su siguiente parada tras Wano.")
];
