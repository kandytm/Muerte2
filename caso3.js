/* Datos del Caso 3 (generado desde app/casos.js con construir_caso.py; los documentos de los sobres van en el libro) */
(window.CASOS=window.CASOS||{})[3]={
 "n": 3,
 "titulo": "Vendimia amarga",
 "limitMin": 90,
 "music": "ambiente-c3.mp3",
 "hero": "img/c3.jpg",
 "decl": {
  "ines": {
   "who": "Inés Robles",
   "role": "enóloga · tomada a la 01:30",
   "text": "Estuve en la fiesta todo el tiempo. A las doce brindé con todos; hay fotos. Después fui un momento a la cava a buscar unas botellas del 98 para Gerardo, que quería abrirlas para los cosechadores. Volví enseguida. Los extractores los revisé a las nueve de la noche y funcionaban perfectamente.",
   "file": "c3-ines.mp3",
   "need": null
  },
  "tomas": {
   "who": "Tomás Lanz",
   "role": "hijo · tomada a la 01:30",
   "text": "Sí, quería que vendiera. ¿Y qué? La venta ya estaba hecha, el lunes se firmaba. No tenía ningún motivo para hacerle daño. A las doce estaba en el patio, sirviendo vino. A las doce y cuarenta fui a buscarlo.",
   "file": "c3-tomas.mp3",
   "need": null
  },
  "paula": {
   "who": "Paula Ríos",
   "role": "compradora · tomada a la 01:30",
   "text": "Llegué a las 22:00. A medianoche estaba en la oficina del primer piso, hablando por teléfono con mis socios sobre la firma del lunes. Desde la ventana vi el brindis.",
   "file": "c3-paula.mp3",
   "need": null
  },
  "raul": {
   "who": "Raúl Sosa",
   "role": "capataz · tomada a la 01:30",
   "text": "A las once hice la ronda de siempre: cerré el portón grande con el pasador, como todas las noches, y miré el tablero: los extractores funcionaban. Después me quedé en la fiesta. La puerta chica no la toqué; esa queda abierta para que don Gerardo baje a medianoche.",
   "file": "c3-raul.mp3",
   "need": null
  },
  "cosechador": {
   "who": "Un cosechador",
   "role": "testigo",
   "text": "No quería meter a nadie en problemas, pero a las doce y cinco más o menos fui al baño, que queda por el pasillo de la cava. Vi a la señora Inés parada frente a la puerta chica de la sala, con la mano en el pasador. Me sonrió y me dijo que estaba esperando a don Gerardo para llevarle unas botellas. Yo seguí de largo. También pasó el barman con una bandeja, pero no se detuvo.",
   "file": "c3-cosechador.mp3",
   "need": "p2"
  }
 },
 "gates": {
  "2": {
   "q": "¿Cuántos minutos pasan entre la ronda de cierre del capataz y la entrada de Gerardo a la sala?",
   "help": "Se escribe solo el número de minutos.",
   "ph": "MINUTOS",
   "inm": "numeric",
   "ans": [
    "60",
    "SESENTA"
   ]
  },
  "3": {
   "q": "¿Cuántos minutos estuvieron apagados los extractores antes de que Gerardo entrara a la sala?",
   "help": "Se escribe solo el número de minutos.",
   "ph": "MINUTOS",
   "inm": "numeric",
   "ans": [
    "5",
    "CINCO"
   ]
  }
 },
 "hints": [
  [
   "Dónde mirar",
   "La hoja de rutina dice quién tiene la clave del tablero. El capataz dice que a las 23:00 \"los extractores funcionaban\". ¿Puede ser cierto y, aun así, haberse apagado después?"
  ],
  [
   "Qué contradicción buscar",
   "Inés dice que fue a la cava \"un momento\" a buscar las botellas del 98. ¿Cuánto tiempo estuvo? ¿Y qué pasó con las botellas?"
  ],
  [
   "Casi la respuesta",
   "El temporizador se programó a las 21:58 con una clave que comparten dos personas. ¿Quién entró a la sala de control a esa hora? Y la puerta lateral se trabó después de que Gerardo entró a las 00:00: ¿quién estuvo en el pasillo de la cava justo después?"
  ]
 ],
 "acusar": {
  "c": {
   "t": "Culpable",
   "opts": [
    "Inés Robles · enóloga",
    "Tomás Lanz · hijo",
    "Paula Ríos · compradora",
    "Raúl Sosa · capataz"
   ],
   "ok": 0
  },
  "m": {
   "t": "Móvil",
   "opts": [
    "Quería quedarse con las botellas del 98, que valían una fortuna",
    "Gerardo iba a venderle la finca a unos dueños que arrancarían las viñas viejas que ella cuidó",
    "Gerardo la iba a despedir por un error en la cosecha",
    "Quería heredar la finca antes de la venta"
   ],
   "ok": 1
  },
  "t": {
   "t": "Método",
   "opts": [
    "Apagó los extractores a mano a las 23:55 y se quedó dentro de la sala",
    "Cerró la sala de fermentación con llave y se llevó la llave",
    "Programó un temporizador que apagó los extractores y trabó por fuera el pasador de la puerta lateral",
    "Contaminó el vino del brindis con un gas"
   ],
   "ok": 2
  }
 },
 "solucion": "<p><strong>Culpable:</strong> Inés Robles, la enóloga.</p>\n<p><strong>Móvil:</strong> Gerardo iba a vender la finca el lunes y los nuevos dueños arrancarían las viñas viejas que Inés había salvado y cuidado durante quince años (Documentos 10 y 11). Para ella, era la destrucción de la obra de su vida.</p>\n<p><strong>Método:</strong></p>\n<ol>\n<li>A las <strong>21:55</strong> entró a la sala de control con su tarjeta (Documento 12) y a las <strong>21:58</strong>, con la clave compartida del tablero, programó el temporizador para apagar los extractores a las <strong>23:55</strong> y desconectó la alarma de gas (Documento 7). Por eso, en la ronda de las 23:00, el capataz vio \"extractores encendidos\": el temporizador aún no había llegado a su hora.</li>\n<li>Sabía que Gerardo bajaba solo a la sala cada medianoche, sin falta (Documento 5). Los extractores se apagaron cinco minutos antes de que entrara, y el gas de la fermentación empezó a acumularse.</li>\n<li>Después del brindis salió hacia el pasillo de la cava (foto de las 00:03, Documento 6). Entre las <strong>00:03 y las 00:06</strong> cerró por fuera el pasador de la puerta lateral (Documentos 12 y 13) y luego entró a la cava con su tarjeta a las 00:06 para tener una excusa. Salió a las 00:14 <strong>sin las botellas</strong> que decía ir a buscar (Documentos 8 y 14).</li>\n</ol>\n<p><strong>Por qué no fueron los demás:</strong></p>\n<ul>\n<li><strong>Raúl</strong> comparte la clave del tablero, pero no entró a la sala de control antes de las 23:01 y solo consultó la pantalla; cerró el portón grande a las 23:00 y sus huellas no están en el pasador de la puerta lateral (Documentos 7 y 12).</li>\n<li><strong>Paula</strong> estuvo al teléfono de 23:52 a 00:21 en la oficina del primer piso (Documento 9). Además, la muerte de Gerardo ponía en riesgo la compra que ella venía a cerrar.</li>\n<li><strong>Tomás</strong> quería la venta, y la venta ya estaba asegurada para el lunes: la muerte de su padre la retrasaba. Estuvo en el patio, sirviendo vino, hasta las 00:40.</li>\n</ul>\n<p><strong>El giro:</strong> el sospechoso evidente era el capataz, que cerró la sala con el pasador \"como todas las noches\". Pero la trampa estaba en el temporizador, programado dos horas antes, y en la puerta que nadie miraba.</p>\n<p><em>El contrato de venta se iba a firmar ante el notario Teodoro Bas. Tercera aparición.</em></p>",
 "palabra": "SELLO",
 "retos": [
  {
   "t": "Las botellas de la bodega",
   "q": "Cada tanque de la sala guarda 600 litros. Con los 8 tanques llenos, ¿cuántas botellas de tres cuartos de litro (0,75 L) se pueden llenar?",
   "ans": [
    "6400"
   ],
   "help": "Primero se calcula cuántos litros hay en total y después se divide por 0,75.",
   "ph": "0000",
   "inm": "numeric",
   "need": null
  },
  {
   "t": "La etiqueta cifrada",
   "q": "En una caja de la bodega hay una etiqueta con una palabra cifrada: ZIRHMQME. La pista dice: «la A se escribe E». Cada letra se corrió el mismo número de lugares en el alfabeto. ¿Qué palabra es?",
   "ans": [
    "VENDIMIA"
   ],
   "help": "Para descifrar, se retroceden 4 letras cada vez: la Z vuelve a ser V.",
   "ph": "PALABRA",
   "inm": "text",
   "need": null
  },
  {
   "t": "Las noches de la vendimia",
   "q": "Gerardo bajaba a la sala cada noche de la vendimia desde hacía 40 años. Si la vendimia dura 20 noches por año, ¿cuántas veces bajó en total?",
   "ans": [
    "800"
   ],
   "help": "Se multiplican los 40 años por las 20 noches de cada año.",
   "ph": "0",
   "inm": "numeric",
   "need": "e2"
  }
 ]
};
