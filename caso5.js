/* Datos del Caso 5 (generado desde app/casos.js con construir_caso.py; los documentos de los sobres van en el libro) */
(window.CASOS=window.CASOS||{})[5]={
 "n": 5,
 "titulo": "Regreso al amanecer",
 "limitMin": 120,
 "music": "ambiente-c5.mp3",
 "hero": "img/c5.jpg",
 "decl": {
  "damian": {
   "who": "Damián Encina",
   "role": "hermano · tomada a las 11:30",
   "text": "Mi hermano salía de noche cuando se le antojaba, no era raro. Yo estuve en la fiesta toda la noche, cerca del escenario. Lo vi irse a preparar la lancha a las once y media. A las doce, cuando salió, yo estaba bailando con la gente del pueblo. Hace una semana que no piso el galpón de redes.",
   "file": "c5-damian.mp3",
   "need": null
  },
  "lidia": {
   "who": "Lidia Encina",
   "role": "esposa · tomada a las 11:30",
   "text": "No voy a mentir: estábamos mal. Pero era mi marido. A las once y media se fue de la mesa y no lo volví a ver. Yo me quedé con mis hermanas hasta la una; ellas pueden confirmarlo.",
   "file": "c5-lidia.mp3",
   "need": null
  },
  "fermin": {
   "who": "Fermín Lagos",
   "role": "pescador rival · tomada a las 11:30",
   "text": "Lo que dije en el bar lo dije borracho. Esa noche estuve en mi barco, en el amarradero, arreglando una red. Vi salir La Gaviota a las doce. Me llamó la atención que Salvador caminara tan ligero por el muelle, saltando de una cuerda a otra, como cuando era joven.",
   "file": "c5-fermin.mp3",
   "need": null
  },
  "abril": {
   "who": "Abril Soto",
   "role": "operadora de radio · tomada a las 11:30",
   "text": "A las 00:20 entró el mensaje por el canal del puerto: 'Todo en orden, vuelvo al amanecer'. Era su voz, sin duda: la conozco hace años. Sonaba tranquilo. Me pareció escuchar música de fondo, pero pensé que tenía la radio de la lancha encendida.",
   "file": "c5-abril.mp3",
   "need": null
  },
  "testigo1": {
   "who": "Testigo del amarradero",
   "role": "testigo",
   "text": "Pasadas las doce y cuarto vi a Damián llegar al muelle de la fiesta todo mojado, con el pelo pegado. Dijo que un borracho le había tirado una cerveza encima. Se cambió la camisa en el auto. A Lidia, la esposa, la vi toda la noche en la mesa de la familia, con sus dos hermanas.",
   "file": "c5-testigo1.mp3",
   "need": "p1"
  },
  "testigo2": {
   "who": "Testigo del bote de remos",
   "role": "testigo",
   "text": "Pasadas las doce vi La Gaviota salir despacio y apagar el motor cerca de las rocas. Un hombre de amarillo se tiró al agua y nadó hasta la orilla. Pensé que era una broma de la fiesta.",
   "file": "c5-testigo2.mp3",
   "need": "p2"
  }
 },
 "gates": {
  "2": {
   "q": "¿Cuántas radios portátiles tiene la flota Encina?",
   "help": "Se escribe solo el número.",
   "ph": "NÚMERO",
   "inm": "numeric",
   "ans": [
    "3",
    "TRES"
   ]
  },
  "3": {
   "q": "¿Cuántos minutos pasaron entre el primer registro de la radio del puerto y el mensaje de las 00:20?",
   "help": "Se escribe solo el número de minutos.",
   "ph": "MINUTOS",
   "inm": "numeric",
   "ans": [
    "22",
    "VEINTIDOS"
   ]
  }
 },
 "hints": [
  [
   "Dónde mirar",
   "Fermín vio a \"Salvador\" caminar ligero, saltando por el muelle. ¿Qué dice el informe sobre su pierna?"
  ],
  [
   "Qué contradicción buscar",
   "Abril oyó música de fondo en el mensaje de las 00:20. Conviene comparar con el programa de la fiesta y con el identificador del transmisor."
  ],
  [
   "Casi la respuesta",
   "El mensaje salió de la portátil P-3 y la frase ya estaba grabada de una semana antes. Conviene buscar quién tiene la P-3 y quién apareció mojado en la fiesta."
  ]
 ],
 "acusar": {
  "c": {
   "t": "Culpable",
   "opts": [
    "Damián Encina · hermano",
    "Lidia Encina · esposa",
    "Fermín Lagos · pescador rival",
    "Abril Soto · operadora de radio"
   ],
   "ok": 0
  },
  "m": {
   "t": "Móvil",
   "opts": [
    "Vengarse de una vieja deuda de juego con Salvador",
    "Quedarse con la lancha La Gaviota",
    "Salvador iba a ceder su mitad de la flota a la cooperativa y Damián perdería poder; además cobraba el seguro",
    "Evitar que Salvador revelara que pescaba en zona prohibida"
   ],
   "ok": 2
  },
  "t": {
   "t": "Método",
   "opts": [
    "Lo empujó al mar desde La Gaviota y volvió nadando a la fiesta",
    "Lo dejó en el bote de remos y simuló un naufragio",
    "Dañó el motor de la lancha para que se hundiera en alta mar",
    "Lo golpeó en el galpón de redes, se hizo pasar por él con el impermeable amarillo y fingió el mensaje de radio desde la fiesta"
   ],
   "ok": 3
  }
 },
 "solucion": "<p><strong>Culpable:</strong> Damián Encina, el hermano.</p>\n<p><strong>Móvil:</strong> el lunes Salvador iba a ceder su mitad de la flota a la cooperativa, y Damián quedaría sin poder de decisión (Documento 11). Mientras la cesión no se firmara, Damián era el beneficiario del seguro de vida de Salvador (Documento 12).</p>\n<p><strong>Método:</strong></p>\n<ol>\n<li>Entre las <strong>23:30 y las 00:00</strong>, en el galpón de redes, junto al muelle viejo, golpeó a Salvador con un remo y escondió el cuerpo bajo el muelle (Documentos 7 y 14).</li>\n<li>A las <strong>00:00</strong> se puso el impermeable amarillo de su hermano y salió con <em>La Gaviota</em>. Por eso Fermín vio a \"Salvador\" caminar ligero: el verdadero Salvador renqueaba (Documentos 1 y 4).</li>\n<li>Cerca de la escollera apagó el motor, se quitó el impermeable (que quedó en las rocas) y nadó hasta la orilla (Documentos 13 y 15). Llegó mojado a la fiesta pasadas las 00:15 e inventó lo de la cerveza (Documento 10).</li>\n<li>Para que todos creyeran que Salvador seguía vivo en el mar, a las <strong>00:20</strong>, ya en la fiesta, reprodujo por su portátil <strong>P-3</strong> la frase grabada la semana anterior (Documentos 8, 9 y 13). Después guardó la radio en la guantera de su auto. La música de fondo que oyó Abril era \"La Marea\", que la banda tocaba en ese momento: el mensaje se envió desde la fiesta, no desde el mar (Documento 5).</li>\n</ol>\n<p><strong>Por qué no fueron los demás:</strong></p>\n<ul>\n<li><strong>Lidia</strong> estuvo con sus hermanas hasta la una; su portátil es la P-2, que no transmitió.</li>\n<li><strong>Fermín</strong> estaba en su barco y fue el testigo que notó el detalle de la pierna; no tenía radio de la flota Encina.</li>\n<li><strong>Abril</strong> solo recibió el mensaje; el registro muestra que vino de la P-3.</li>\n</ul>\n<p><em>La cesión se iba a firmar ante Teodoro Bas. Ya son cinco casos con el mismo nombre.</em></p>",
 "palabra": "FIRMA",
 "retos": [
  {
   "t": "La travesía de la lancha",
   "q": "Una lancha sale del muelle y avanza a 6 nudos (6 millas náuticas por hora) hasta una escollera que está a 3 millas. ¿Cuántos minutos tarda en llegar?",
   "ans": [
    "30"
   ],
   "help": "A 6 millas por hora, 3 millas son media hora.",
   "ph": "00",
   "inm": "numeric",
   "need": null
  },
  {
   "t": "El mensaje de la baliza",
   "q": "En una baliza del puerto hay una palabra cifrada: FRFSJHJW. La pista dice: «la A se escribe F». Cada letra se corrió el mismo número de lugares en el alfabeto. ¿Qué palabra es?",
   "ans": [
    "AMANECER"
   ],
   "help": "Para descifrar, se retroceden 5 letras cada vez: la F vuelve a ser A.",
   "ph": "PALABRA",
   "inm": "text",
   "need": null
  },
  {
   "t": "Los remos del muelle",
   "q": "En el muelle hay 5 barcas con 4 remos cada una, y 3 remos están rotos. ¿Cuántos remos sirven?",
   "ans": [
    "17"
   ],
   "help": "Primero se cuentan todos los remos y después se restan los rotos.",
   "ph": "00",
   "inm": "numeric",
   "need": "e2"
  }
 ]
};
