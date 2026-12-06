/* Datos del Final (caso 7): se abre con las seis palabras del búho. Generado con construir_final.py */
(window.CASOS=window.CASOS||{})[7]={
 "n": 7,
 "final": true,
 "titulo": "La firma del búho",
 "limitMin": 120,
 "music": "ambiente-c7.mp3",
 "hero": "img/c7.jpg",
 "lock": {
  "hash": "293x4ean1b8",
  "n": 6
 },
 "decl": {
  "irma": {
   "who": "Irma Lindner",
   "role": "hija · tomada a la 01:00",
   "file": "c7-irma.mp3",
   "need": null,
   "text": "Sí, discutí con mi padre: no me quiso decir qué iba a anunciar, solo que era «una deuda vieja que había que pagar». A las 23:58 subí con Gaspar a buscarlo para el brindis. Oímos el golpe a las 23:59. Golpeamos, gritamos. La puerta no abría."
  },
  "gaspar": {
   "who": "Gaspar Ochoa",
   "role": "bibliotecario · tomada a la 01:00",
   "file": "c7-gaspar.mp3",
   "need": null,
   "text": "Mi llave estaba en mi bolsillo toda la noche; aquí la tienen. Desde la puerta se veía la llave puesta del lado de adentro, por el ojo de la cerradura. Nadie salió por esa puerta, se lo juro: estuvimos ahí, frente a ella, desde las 23:59 hasta que llegó la policía."
  },
  "teodoro": {
   "who": "Teodoro Bas",
   "role": "notario · tomada a la 01:00",
   "file": "c7-teodoro.mp3",
   "need": null,
   "text": "Llegué tarde a la gala: tenía una firma en mi notaría y vine caminando. Entré por la puerta de la calle pasadas las doce y subí directo porque escuché el revuelo; llegué al pasillo de la biblioteca a las 00:08. Conocía a Octavio desde hace treinta años. Qué tragedia."
  },
  "leo": {
   "who": "Leo Funes",
   "role": "fotógrafo · tomada a la 01:00",
   "file": "c7-leo.mp3",
   "need": null,
   "text": "Desde las 23:30 estuve en el descanso de la escalera principal, haciendo fotos de los invitados que subían y bajaban. Tengo todo con hora."
  }
 },
 "gates": {
  "2": {
   "q": "Las cinco primeras palabras del búho (tinta, pluma, sello, legajo y firma) pertenecen al mismo oficio. ¿Cuál es?",
   "help": "Se escribe una sola palabra, el oficio.",
   "ph": "OFICIO",
   "inm": "text",
   "ans": [
    "NOTARIO",
    "NOTARIA",
    "ESCRIBANO"
   ]
  },
  "3": {
   "q": "Según el portero, ¿a qué hora llegó el notario Bas a la gala?",
   "help": "Se escriben cuatro números, sin dos puntos (por ejemplo, 2130).",
   "ph": "0000",
   "inm": "numeric",
   "ans": [
    "2315"
   ]
  }
 },
 "hints": [
  [
   "Dónde mirar",
   "El plano: la biblioteca tiene una sola puerta, pero también un entrepiso con un rincón tapado por una cortina."
  ],
  [
   "Qué contradicción buscar",
   "Bas dice que llegó caminando desde la calle pasadas las doce. Llovía fuerte desde las 23:40. ¿Cómo estaba su ropa? ¿Y qué dice el portero?"
  ],
  [
   "Casi la respuesta",
   "Las cinco primeras palabras (tinta, pluma, sello, legajo, firma) son herramientas de un notario, y la sexta (noche) es la hora. Nadie salió por la puerta porque el culpable nunca salió: esperó adentro."
  ]
 ],
 "acusar": {
  "c": {
   "t": "Culpable",
   "ok": 2,
   "opts": [
    "Irma Lindner · hija",
    "Gaspar Ochoa · bibliotecario",
    "Teodoro Bas · notario",
    "Leo Funes · fotógrafo"
   ]
  },
  "m": {
   "t": "Móvil",
   "ok": 1,
   "opts": [
    "Heredar la presidencia del Ateneo y la casa familiar",
    "Vengar a su padre, culpado por los siete consejeros de un fraude que ellos cometieron",
    "Impedir que Lindner anunciara «una deuda vieja» que dejaría al Ateneo en ruina",
    "Quedarse con los papeles de la Fundación del Lago"
   ]
  },
  "t": {
   "t": "Método",
   "ok": 2,
   "opts": [
    "Entró con su propia copia de la llave, lo empujó desde la escalera rodante y volvió a cerrar la puerta por fuera",
    "Dejó la escalera rodante rota desde antes de la gala para que cediera cuando Lindner subiera",
    "Llegó antes de la lluvia, se escondió en el entrepiso tras la cortina, empujó la parte alta de la escalera a las 23:59 y bajó sin ser visto cuando la policía forzó la puerta",
    "Entró detrás de la policía a las 00:05, lo empujó antes de que nadie mirara y se quedó junto a la puerta"
   ]
  }
 },
 "solucion": "<p><strong>Culpable:</strong> Teodoro Bas, el notario.</p>\n<p><strong>Móvil:</strong> hace veinte años, los siete consejeros de la Fundación del Lago (Aurelio Vidal, Bruno Salas, Gerardo Lanz, Victoria Montes, Salvador Encina, Leandro Ferraz y Octavio Lindner) culparon a su padre, el notario Arturo Bas, de un fraude que ellos cometieron. Arturo perdió la matrícula y murió meses después (Documento F11). Teodoro dedicó su vida a la venganza: estuvo cerca de los seis primeros, guardó sus papeles y firmó cada final con su búho, aunque cada uno cayó a manos de otra persona y por sus propias culpas (Documento F6). Lindner era el último. La ironía: esa misma noche, Lindner iba a confesar y a limpiar el nombre de Arturo Bas (Documento F12). Teodoro nunca abrió la carpeta.</p>\n<p><strong>Método:</strong></p>\n<ol>\n<li>Llegó a las 23:15, antes de la lluvia, dejó su sombrero en el guardarropa (Documento F8) y subió a la biblioteca antes de que Leo Funes empezara a fotografiar la escalera a las 23:30. Por eso no hay ninguna foto suya subiendo (Documento F5).</li>\n<li>Se escondió en el rincón de lectura del entrepiso, detrás de la cortina de terciopelo (Documentos F2 y F10).</li>\n<li>Lindner entró a las 23:31, cerró la puerta con llave por dentro, como hacía siempre, y subió a la escalera rodante a buscar papeles de los estantes altos.</li>\n<li>A las 23:59, desde el entrepiso, Bas empujó la parte alta de la escalera, que queda al alcance de un brazo (Documento F10). Lindner cayó. En el movimiento, Bas se enganchó la manga en la cortina: hebra de terciopelo y polvo en el puño (Documento F9).</li>\n<li>Dejó la carta y la lista sobre el escritorio (Documentos F6 y F13) y volvió a esconderse en el entrepiso. La puerta siguió cerrada por dentro porque nadie salió por ella.</li>\n<li>A las 00:05 la policía forzó la puerta. En la confusión, mientras todos miraban el cuerpo, Bas bajó por la escalera de caracol y se plantó en el pasillo, junto a la puerta, como si acabara de llegar (Documentos F4 y F5, 00:08).</li>\n<li>Su mentira lo delató: dijo que había llegado «caminando desde la calle» pasadas las doce, pero llovía fuerte desde las 23:40 y su ropa estaba seca (Documentos F7 y F9). El portero no lo vio volver a entrar (Documento F8).</li>\n</ol>\n<p><strong>Las seis palabras:</strong> TINTA · PLUMA · SELLO · LEGAJO · FIRMA · NOCHE. Las cinco primeras son las herramientas de un notario; la sexta, la hora de su venganza. La pluma de Bas lleva grabado el mismo búho (Documento F9).</p>\n<p><strong>Por qué no fueron los demás:</strong></p>\n<ul>\n<li><strong>Irma y Gaspar</strong> estaban juntos, subiendo la escalera, en la foto de las 23:58, y después frente a la puerta cerrada.</li>\n<li><strong>Leo Funes</strong> estuvo en el descanso de la escalera toda la noche, fotografiando.</li>\n</ul>",
 "palabra": "",
 "retos": [
  {
   "t": "La lluvia de la noche",
   "q": "El informe meteorológico dice que llovió con fuerza e ininterrumpidamente desde las 23:40 hasta las 02:00. ¿Cuántos minutos llovió esa noche?",
   "ans": [
    "140",
    "CIENTO CUARENTA"
   ],
   "help": "De 23:40 a 00:00 son 20 minutos; de 00:00 a 02:00, 120.",
   "ph": "MINUTOS",
   "inm": "numeric",
   "need": null
  },
  {
   "t": "A solas con los libros",
   "q": "Octavio Lindner subió solo a la biblioteca a las 23:31 y el golpe se oyó a las 23:59. ¿Cuántos minutos estuvo a solas antes del golpe?",
   "ans": [
    "28",
    "VEINTIOCHO"
   ],
   "help": "Se restan las horas: de las 23:31 a las 23:59.",
   "ph": "MINUTOS",
   "inm": "numeric",
   "need": null
  },
  {
   "t": "Las seis palabras",
   "q": "Las seis palabras del búho son TINTA, PLUMA, SELLO, LEGAJO, FIRMA y NOCHE. ¿Cuántas letras suman entre todas?",
   "ans": [
    "31",
    "TREINTA Y UNO"
   ],
   "help": "Cinco de las palabras tienen 5 letras y una tiene 6.",
   "ph": "TOTAL",
   "inm": "numeric",
   "need": "p1"
  }
 ]
};
