/* Datos del Caso 1 (generado desde app/casos.js con construir_caso.py; los documentos de los sobres van en el libro) */
(window.CASOS=window.CASOS||{})[1]={
 "n": 1,
 "titulo": "Último brindis en la villa del lago",
 "limitMin": 45,
 "music": "ambiente-c1.mp3",
 "hero": "img/c1.jpg",
 "decl": {
  "clara": {
   "who": "Clara Vidal",
   "role": "sobrina · tomada a la 01:40",
   "text": "Sí, discutí con mi tío en la cena, no lo voy a negar. Cosas de familia. Después del anuncio del brindis subí al baño de arriba; estuve ahí desde las 23:50 hasta casi las doce, me estaba arreglando. Bajé justo para el brindis. Mi tío estaba feliz. No entiendo nada.",
   "file": "c1-clara.mp3",
   "need": null
  },
  "ernesto": {
   "who": "Ernesto Ruiz",
   "role": "socio · tomada a la 01:40",
   "text": "Aurelio era como un hermano para mí. Poco antes del anuncio del brindis salí a la terraza a fumar un cigarrillo. Estuve ahí solo, desde las 23:35 hasta las 00:00, mirando el lago. Entré directo al salón para el brindis. Él tomó su copa de siempre, la grabada, y brindamos por cincuenta años de amistad.",
   "file": "c1-ernesto.mp3",
   "need": null
  },
  "rosa": {
   "who": "Rosa Medina",
   "role": "ama de llaves · tomada a la 01:40",
   "text": "Serví el champán a las 23:50 en la cocina: cinco copas, la del señor en el centro, como siempre. Llevé la bandeja al salón y la dejé sobre la mesa de mármol a las 23:52. Ahí sonó el timbre de servicio: era el chico de la pastelería con la torta. Lo atendí en la puerta de servicio, firmé, acomodé la torta y volví al salón con ella a las 23:58. La bandeja estaba igual, nadie había tocado nada… o eso me pareció.",
   "file": "c1-rosa.mp3",
   "need": null
  },
  "julian": {
   "who": "Julián Prado",
   "role": "médico · tomada a la 01:40",
   "text": "Desde las 23:45 estuve en la biblioteca, conversando con Ernesto sobre la salud de Aurelio. Ernesto salió a las 23:53; dijo que iba a buscar el encendedor al abrigo. Volvió a las 23:57. Mientras tanto me quedé mirando el jardín por la ventana; a las 23:56 vi a Clara afuera, caminando con el teléfono pegado a la oreja. A las doce fuimos todos al salón.",
   "file": "c1-julian.mp3",
   "need": null
  },
  "clara2": {
   "who": "Clara Vidal",
   "role": "nueva declaración · 02:30",
   "text": "Está bien: no estuve en el baño. Salí al jardín a llamar a mi abogado. En la cena mi tío me dijo que el lunes iba a hacer 'un cambio importante' y pensé que era en el testamento. Me asusté y le mentí a la policía porque sabía cómo iba a sonar. Pero estuve afuera todo el tiempo, del lado del lago, lejos del salón. Mi abogado puede confirmarlo.",
   "file": "c1-clara2.mp3",
   "need": "p1"
  },
  "julian2": {
   "who": "Julián Prado",
   "role": "nueva declaración · 02:45",
   "text": "Olvidé decirlo antes: mientras Ernesto estaba fuera, llamé desde el teléfono de la biblioteca a la guardia del hospital para preguntar por un paciente. Hablé unos cuatro minutos. No me moví de la ventana.",
   "file": "c1-julian2.mp3",
   "need": "p1"
  }
 },
 "gates": {
  "2": {
   "q": "¿Cuántos minutos estuvo sola la bandeja de las copas en el salón?",
   "help": "Se escribe solo el número de minutos.",
   "ph": "MINUTOS",
   "inm": "numeric",
   "ans": [
    "6",
    "SEIS"
   ]
  },
  "3": {
   "q": "¿Cuántos minutos más duró la llamada de Clara que la llamada del teléfono fijo de la biblioteca?",
   "help": "Se escribe solo el número de minutos.",
   "ph": "MINUTOS",
   "inm": "numeric",
   "ans": [
    "4",
    "CUATRO"
   ]
  }
 },
 "hints": [
  [
   "Dónde mirar",
   "Conviene comparar las declaraciones con el plano. ¿Desde dónde se llega al vestíbulo? ¿Y desde dónde a la cocina?"
  ],
  [
   "Qué contradicción buscar",
   "Ernesto dice que estuvo en la terraza de 23:50 a 00:00. Julián dice que estuvo con él en la biblioteca y que salió a las 23:53 \"a buscar el encendedor\". Conviene mirar la foto de las 23:40: ¿dónde tenía Ernesto su encendedor?"
  ],
  [
   "Casi la respuesta",
   "De todos los que pudieron acercarse a la bandeja entre las 23:52 y las 23:58, solo uno no tiene coartada: Rosa estaba con el repartidor, Clara hablaba por teléfono en el jardín y Julián llamaba al hospital desde la biblioteca."
  ]
 ],
 "acusar": {
  "c": {
   "t": "Culpable",
   "opts": [
    "Clara Vidal · sobrina",
    "Ernesto Ruiz · socio",
    "Rosa Medina · ama de llaves",
    "Julián Prado · médico",
    "Teodoro Bas · notario"
   ],
   "ok": 1
  },
  "m": {
   "t": "Móvil",
   "opts": [
    "Heredar antes de un cambio de testamento",
    "Impedir una denuncia por dinero sacado de la editorial",
    "Vengarse de un viejo agravio personal",
    "Evitar que se descubriera un error médico"
   ],
   "ok": 1
  },
  "t": {
   "t": "Método",
   "opts": [
    "Vertió un preparado de dedalera en la copa grabada mientras la bandeja estaba sola",
    "Envenenó la botella de champán en la cocina antes de servir",
    "Puso el veneno en la torta de chocolate",
    "Se lo dio en la mano durante el brindis"
   ],
   "ok": 0
  }
 },
 "solucion": "<p><strong>Culpable:</strong> Ernesto Ruiz, el socio.</p>\n<p><strong>Móvil:</strong> Aurelio había descubierto que Ernesto sacaba dinero de la editorial con facturas de imprenta inventadas, y pensaba denunciarlo el lunes (Documento 12). Ernesto sabía que lo estaban investigando: la contadora le avisó que Aurelio había pedido los libros contables (Documento 13). Con Aurelio muerto, la denuncia no llegaría.</p>\n<p><strong>Método:</strong> esa tarde, al llegar a la villa, Ernesto arrancó hojas de dedalera y preparó un líquido con ellas, del macizo de flores de la terraza (Documentos 8 y 14) y lo llevó en un frasco en el bolsillo del abrigo. A las 23:53 salió de la biblioteca con la excusa del encendedor, que en realidad tenía en la chaqueta (foto de las 23:40 y Documento 16). Para llegar al vestíbulo tuvo que cruzar el salón de los espejos, donde la bandeja estaba sola desde las 23:52. Vertió el preparado en la copa grabada del centro (foto de las 23:55, Documento 15), guardó el frasco en el abrigo y volvió a la biblioteca a las 23:57. Después mintió diciendo que había estado toda la noche en la terraza.</p>\n<p><strong>Por qué no fueron los demás:</strong></p>\n<ul>\n<li><strong>Rosa</strong> estaba en la cocina con el repartidor de 23:53 a 23:57 (Documento 5). La cocina no conecta con el salón por el pasillo de servicio.</li>\n<li><strong>Clara</strong> mintió sobre el baño, pero estaba en el jardín, junto al lago, hablando con su abogado de 23:51 a 23:59 (Documentos 9 y 10). Julián la vio afuera a las 23:56.</li>\n<li><strong>Julián</strong> estuvo en la biblioteca hablando con el hospital de 23:54 a 23:58 (Documentos 9 y 11).</li>\n</ul>\n<p><em>Un detalle para la temporada: el notario Teodoro Bas se fue a las 23:30… pero su tarjeta terminó en la chaqueta de la víctima. Recuerden ese nombre.</em></p>",
 "palabra": "TINTA",
 "retos": [
  {
   "t": "El reloj del salón",
   "q": "En el salón de los espejos hay un reloj de pared que se atrasa 10 minutos cada hora. Lo pusieron en hora a las 22:00, cuando empezó la cena. Cuando llegó el brindis, a las 00:00 en punto, ¿qué hora marcaba ese reloj? Se escriben cuatro números, sin dos puntos.",
   "ans": [
    "2340"
   ],
   "help": "Cada hora real, el reloj avanza solo 50 minutos. Entre las 22:00 y las 00:00 pasaron 2 horas.",
   "ph": "0000",
   "inm": "numeric",
   "need": null
  },
  {
   "t": "La palabra de la lista",
   "q": "En el margen de su lista de invitados, Aurelio escribió una palabra cifrada: EULQGLV. Dejó una pista: «la A se escribe D». Cada letra se corrió el mismo número de lugares en el alfabeto. ¿Qué palabra escribió?",
   "ans": [
    "BRINDIS"
   ],
   "help": "Para descifrar, se retroceden 3 letras cada vez: la E vuelve a ser B.",
   "ph": "PALABRA",
   "inm": "text",
   "need": null
  },
  {
   "t": "Las hojas de la dedalera",
   "q": "El jardinero cuenta 12 dedaleras en el macizo de la terraza. Cada una tenía 9 hojas grandes y a cada una le faltan 3. ¿Cuántas hojas grandes quedan en total en el macizo?",
   "ans": [
    "72"
   ],
   "help": "Primero se calcula cuántas hojas le quedan a cada planta; después se multiplica por las 12 plantas.",
   "ph": "0",
   "inm": "numeric",
   "need": "e2"
  }
 ]
};
