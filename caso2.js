/* Datos del Caso 2 (generado desde app/casos.js con construir_caso.py; los documentos de los sobres van en el libro) */
(window.CASOS=window.CASOS||{})[2]={
 "n": 2,
 "titulo": "La noche de los fuegos",
 "limitMin": 45,
 "music": "ambiente-c2.mp3",
 "hero": "img/c2.jpg",
 "decl": {
  "marta": {
   "who": "Marta Ibarra",
   "role": "coleccionista · tomada a la 01:15",
   "text": "Llegué a las 23:30, justo cuando empezaban los fuegos. Subimos a la azotea, brindamos, charlamos de piezas antiguas. Cuando terminaron los fuegos, a las 23:50, me despedí. Bruno estaba perfectamente: se quedó arriba terminando su copa. Yo crucé el puente y a las 23:55 ya estaba en el bar El Remo. Aquí tienen el recibo, por si les sirve. Me quedé ahí hasta pasadas las doce y cuarto, con mucha gente.",
   "file": "c2-marta.mp3",
   "need": null
  },
  "ivan": {
   "who": "Iván Salas",
   "role": "sobrino y aprendiz · tomada a la 01:15",
   "text": "Salí a las 23:00 a ver los fuegos en una barca con amigos. Volví pasadas las doce y entré por el callejón. Ahí lo vi. No sé nada más.",
   "file": "c2-ivan.mp3",
   "need": null
  },
  "gloria": {
   "who": "Gloria Paz",
   "role": "vecina · tomada a la 01:15",
   "text": "Yo miraba los fuegos desde mi azotea. En medio del espectáculo, cuando más ruido había, escuché un grito fuerte del lado de Bruno. Pensé que era alguien festejando. Un rato antes vi una figura con ropa clara junto a la baranda de él, pero con el humo no distinguí nada más. Después de las campanas ya no vi a nadie.",
   "file": "c2-gloria.mp3",
   "need": null
  },
  "hugo": {
   "who": "Hugo Ferrer",
   "role": "restaurador · tomada a la 01:15",
   "text": "Esa noche no trabajé. Me fui del taller a las 23:10 y fui a otro bar a ver los fuegos. Sí, Bruno me debía tres meses de sueldo. Pero muerto no me paga nada.",
   "file": "c2-hugo.mp3",
   "need": null
  }
 },
 "gates": {
  "2": {
   "q": "¿Cuántos minutos pasan entre el final de los fuegos, según el programa oficial, y la hora en que se detuvo el reloj de Bruno?",
   "help": "Se escribe solo el número de minutos.",
   "ph": "MINUTOS",
   "inm": "numeric",
   "ans": [
    "17",
    "DIECISIETE"
   ]
  },
  "3": {
   "q": "¿Cuántos minutos pasaron entre la primera y la última foto de Iván en la barca?",
   "help": "Se escribe solo el número de minutos.",
   "ph": "MINUTOS",
   "inm": "numeric",
   "ans": [
    "15",
    "QUINCE"
   ]
  }
 },
 "hints": [
  [
   "Dónde mirar",
   "Conviene comparar la hora del reloj (00:07) con lo que oyó la vecina y con el programa del festival."
  ],
  [
   "Qué contradicción buscar",
   "Si Bruno cayó durante los fuegos (antes de las 23:50), ¿quién estaba con él en la azotea? ¿Y qué ganaría esa persona si todos creyeran que cayó a las 00:07?"
  ],
  [
   "Casi la respuesta",
   "Iván estaba en la barca y Hugo pagaba en un bar a 20 minutos. La vecina vio a alguien con ropa clara. Conviene revisar de qué color era la manga del vestido en la foto de las 23:41."
  ]
 ],
 "acusar": {
  "c": {
   "t": "Culpable",
   "opts": [
    "Marta Ibarra · coleccionista",
    "Iván Salas · sobrino y aprendiz",
    "Gloria Paz · vecina",
    "Hugo Ferrer · restaurador"
   ],
   "ok": 0
  },
  "m": {
   "t": "Móvil",
   "opts": [
    "Heredar la tienda de antigüedades de Bruno",
    "Evitar que Bruno revelara una deuda de juego",
    "Bruno le vendió un jarrón falso y ella fue a exigirle el dinero",
    "Vengarse porque Bruno la había despedido"
   ],
   "ok": 2
  },
  "t": {
   "t": "Método",
   "opts": [
    "Lo empujó a las 00:07 y se fue directo a la barca",
    "Lo empujó por la baranda durante los fuegos y luego adelantó las agujas de su reloj hasta las 00:07",
    "Lo envenenó con una copa en la azotea y después lo tiró",
    "Se resbaló solo y ella cambió la hora del reloj para ocultar que lo dejó solo"
   ],
   "ok": 1
  }
 },
 "solucion": "<p><strong>Culpable:</strong> Marta Ibarra, la coleccionista.</p>\n<p><strong>Móvil:</strong> Bruno le había vendido un jarrón falso como si fuera del siglo XVIII (Documento 11). Marta fue esa noche a exigirle el dinero (Documento 12). Discutieron en la azotea y, en un arranque de furia, lo empujó por la baranda baja.</p>\n<p><strong>Método:</strong></p>\n<ol>\n<li>Bruno cayó alrededor de las <strong>23:46</strong>, en pleno espectáculo: el ruido de los fuegos tapó el grito que oyó la vecina (Documentos 2 y 4). La última foto de Marta con Bruno vivo es de las 23:44 (Documento 7), y el video del turista muestra la discusión y a la figura de vestido claro sola a las 23:46 (Documento 13).</li>\n<li>Marta bajó al callejón, <strong>tiró de la corona del reloj, adelantó las agujas hasta las 00:07</strong> y golpeó el vidrio contra el piso para que pareciera roto en la caída (Documentos 6, 8 y 14).</li>\n<li>Cruzó el puente, pagó en El Remo a las 23:58 y se quedó a la vista de todos hasta pasadas las doce y cuarto. Así tenía una \"coartada\" perfecta para las 00:07, y la ofreció sin que nadie se la pidiera (Documento 5).</li>\n</ol>\n<p><strong>Por qué no fueron los demás:</strong></p>\n<ul>\n<li><strong>Iván</strong> estuvo toda la noche en la barca, con fotos de 23:40, 23:47 y 23:55 (Documento 9).</li>\n<li><strong>Hugo</strong> pagó en La Góndola, a 20 minutos a pie, a las 23:35 y a las 23:52 (Documento 10).</li>\n<li><strong>Gloria</strong> estaba en su azotea y su testimonio coincide con el video: vio a la figura clara y oyó el grito durante los fuegos.</li>\n</ul>\n<p><em>El sello del certificado falso era de la notaría de Teodoro Bas. Segunda vez que aparece ese nombre.</em></p>",
 "palabra": "PLUMA",
 "retos": [
  {
   "t": "El reloj de la plaza",
   "q": "El reloj de la torre de la plaza se adelanta 6 minutos cada hora. Lo pusieron en hora a las 21:00. Cuando son las 00:00 en punto, ¿qué hora marca ese reloj? Se escriben cuatro números, sin dos puntos.",
   "ans": [
    "0018"
   ],
   "help": "Pasaron 3 horas, y en cada una el reloj se adelanta 6 minutos.",
   "ph": "0000",
   "inm": "numeric",
   "need": null
  },
  {
   "t": "El mensaje del puente",
   "q": "Alguien dejó una palabra cifrada en una servilleta: RWGPVG. La pista dice: «la A se escribe C». Cada letra se corrió el mismo número de lugares en el alfabeto. ¿Qué palabra es?",
   "ans": [
    "PUENTE"
   ],
   "help": "Para descifrar, se retroceden 2 letras cada vez: la R vuelve a ser P.",
   "ph": "PALABRA",
   "inm": "text",
   "need": null
  },
  {
   "t": "Las tandas de fuegos",
   "q": "El festival lanzó 4 tandas de fuegos. La primera tuvo 120 cohetes y cada tanda siguiente tuvo 30 más que la anterior. ¿Cuántos cohetes se lanzaron en total?",
   "ans": [
    "660"
   ],
   "help": "Las tandas fueron de 120, 150, 180 y 210 cohetes.",
   "ph": "0",
   "inm": "numeric",
   "need": "e2"
  }
 ]
};
