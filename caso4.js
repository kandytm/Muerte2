/* Datos del Caso 4 (generado desde app/casos.js con construir_caso.py; los documentos de los sobres van en el libro) */
(window.CASOS=window.CASOS||{})[4]={
 "n": 4,
 "titulo": "Crimen a la medida",
 "limitMin": 60,
 "music": "ambiente-c4.mp3",
 "hero": "img/c4.jpg",
 "decl": {
  "nico": {
   "who": "Nico Arce",
   "role": "asistente · tomada a la 01:20",
   "text": "Estuve toda la noche en vestuario, cambiando a las modelos y arreglando dobladillos de último momento. A las 23:40 me pidieron coser un abrigo que se había descosido y me quedé en la mesa de costura hasta el final. No entré al camarín en toda la noche. Victoria siempre dejaba el bolso en su camarín.",
   "file": "c4-nico.mp3",
   "need": null
  },
  "lola": {
   "who": "Lola Ferré",
   "role": "modelo principal · tomada a la 01:20",
   "text": "Sí, sé lo de la campaña. Pero esta noche era mi noche: abrí y cerré el desfile. Entre una salida y otra estuve en maquillaje con Carla. A las 23:58 estaba en la pasarela para el cierre; hay mil fotos.",
   "file": "c4-lola.mp3",
   "need": null
  },
  "samuel": {
   "who": "Samuel Ortega",
   "role": "socio inversor · tomada a la 01:20",
   "text": "Estuve en primera fila todo el desfile, al lado del notario Bas y de la prensa. El seguro es normal en cualquier inversión. Victoria era la marca: sin ella, perdí todo.",
   "file": "c4-samuel.mp3",
   "need": null
  },
  "carla": {
   "who": "Carla Méndez",
   "role": "maquilladora · tomada a la 01:20",
   "text": "Yo no toco el maquillaje de Victoria: ella usa solo su labial, el Rojo 07, y no deja que nadie lo toque. Toda la noche estuve en la sala de maquillaje con las modelos.",
   "file": "c4-carla.mp3",
   "need": null
  },
  "costurera": {
   "who": "Una costurera",
   "role": "declaración · 02:00",
   "text": "Nico me pidió el abrigo 14 a las 23:40; dijo que tenía el forro descosido. Yo lo había revisado a las diez y estaba perfecto. Me pareció raro, pero él es el jefe del taller.",
   "file": "c4-costurera.mp3",
   "need": "p2"
  }
 },
 "gates": {
  "2": {
   "q": "¿Cuántos minutos pasaron entre que Victoria salió del camarín y que empezó a faltarle el aire?",
   "help": "Se escribe solo el número de minutos.",
   "ph": "MINUTOS",
   "inm": "numeric",
   "ans": [
    "3",
    "TRES"
   ]
  },
  "3": {
   "q": "¿Cuántos minutos pasaron entre la apertura del camarín con la llave de servicio y la entrada de Victoria a retocarse?",
   "help": "Se escribe solo el número de minutos.",
   "ph": "MINUTOS",
   "inm": "numeric",
   "ans": [
    "30",
    "TREINTA"
   ]
  }
 },
 "hints": [
  [
   "Dónde mirar",
   "Solo dos personas compartían la llave de servicio del camarín. Conviene revisar quién pudo abrirlo a las 23:20 y qué hay en cada mochila."
  ],
  [
   "Qué contradicción buscar",
   "Nico dice que no entró al camarín en toda la noche, pero la llave de servicio abrió a las 23:20. ¿Quién de los dos que la compartían tenía un recibo de maní? ¿Y qué hizo después con el abrigo n.º 14?"
  ],
  [
   "Casi la respuesta",
   "El maní estaba en el labial personal de Victoria, que guardaba en su camarín. Una barrita con maní se compró a las 21:15, aunque nadie podía traer comida de afuera."
  ]
 ],
 "acusar": {
  "c": {
   "t": "Culpable",
   "opts": [
    "Nico Arce · asistente",
    "Lola Ferré · modelo principal",
    "Samuel Ortega · socio inversor",
    "Carla Méndez · maquilladora"
   ],
   "ok": 0
  },
  "m": {
   "t": "Móvil",
   "opts": [
    "Heredar parte de la marca",
    "Evitar que Victoria lo denunciara por robar telas",
    "Victoria iba a presentar con su nombre la colección que él diseñó y a despedirlo",
    "Evitar que ella revelara que filtró bocetos a la competencia"
   ],
   "ok": 2
  },
  "t": {
   "t": "Método",
   "opts": [
    "Puso maní en el catering del backstage y tiró el autoinyector",
    "Mezcló aceite de maní en el labial Rojo 07 y cosió el autoinyector dentro del forro del abrigo n.º 14",
    "Cambió el labial por otro comprado en el kiosco, pero dejó el autoinyector en el bolso",
    "Encerró a Victoria en el camarín sin su bolso"
   ],
   "ok": 1
  }
 },
 "solucion": "<p><strong>Culpable:</strong> Nico Arce, el asistente.</p>\n<p><strong>Móvil:</strong> Nico había diseñado gran parte de la colección, pero Victoria iba a presentarla con su nombre y a despedirlo después del desfile (Documento 10).</p>\n<p><strong>Método:</strong></p>\n<ol>\n<li>A las 21:15 compró una barrita con maní en el kiosco de enfrente, pese a la prohibición (Documentos 5 y 9).</li>\n<li>A las <strong>23:20</strong> entró al camarín con la llave de servicio, que compartía con Carla (Documentos 2 y 8), trituró la barrita y mezcló el maní molido y su aceite en el labial Rojo 07 que Victoria usaba antes de cada saludo (Documento 7) y se llevó el autoinyector del bolso, que estaba en el camarín.</li>\n<li>A las 23:40 pidió el abrigo n.º 14 con la excusa de un forro descosido (que estaba sano, Documento 13) y <strong>cosió el autoinyector dentro del forro</strong> (Documentos 12 y 13). Así, cuando Victoria tuviera la reacción, no encontraría su tratamiento de emergencia.</li>\n<li>A las 23:50 Victoria se retocó con su labial y a las 23:56 comenzó la reacción.</li>\n</ol>\n<p><strong>Por qué no fueron los demás:</strong></p>\n<ul>\n<li><strong>Carla</strong> compartía la llave de servicio, pero nunca tocaba el labial de Victoria, su kit está limpio y el recibo del maní no es suyo (Documentos 4, 7 y 9).</li>\n<li><strong>Lola</strong> estaba en maquillaje y en la pasarela y no tenía ninguna de las dos llaves.</li>\n<li><strong>Samuel</strong> estuvo en primera fila todo el final, con fotos y testigos (Documento 11). El seguro era sospechoso, pero sin Victoria la marca perdía su valor.</li>\n</ul>\n<p><em>Teodoro Bas estaba en primera fila… y se fue antes de que nadie pudiera hablar con él.</em></p>",
 "palabra": "LEGAJO",
 "retos": [
  {
   "t": "El tiempo del vestidor",
   "q": "El desfile tiene 12 modelos. Cada una hace 3 cambios de vestuario y cada cambio dura 4 minutos en el vestidor. ¿Cuántos minutos de vestidor suman en total?",
   "ans": [
    "144"
   ],
   "help": "Primero se calcula cuántos cambios hay en total y luego se multiplica por 4 minutos.",
   "ph": "000",
   "inm": "numeric",
   "need": null
  },
  {
   "t": "La palabra en el espejo",
   "q": "Alguien escribió con lápiz labial una palabra cifrada en un espejo: QBTBSFMB. La pista dice: «la A se escribe B». Cada letra se corrió el mismo número de lugares en el alfabeto. ¿Qué palabra es?",
   "ans": [
    "PASARELA"
   ],
   "help": "Para descifrar, se retrocede 1 letra cada vez: la Q vuelve a ser P.",
   "ph": "PALABRA",
   "inm": "text",
   "need": null
  },
  {
   "t": "El kiosco",
   "q": "Un kiosco vende barritas a 3 y jugos a 5. Si alguien compra 2 barritas y 3 jugos y paga con un billete de 50, ¿cuánto vuelto recibe?",
   "ans": [
    "29"
   ],
   "help": "Se calcula cuánto cuestan en total las 2 barritas y los 3 jugos, y se resta de 50.",
   "ph": "00",
   "inm": "numeric",
   "need": "e2"
  }
 ]
};
