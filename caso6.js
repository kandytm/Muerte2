/* Datos del Caso 6 (generado desde app/casos.js con construir_caso.py; los documentos de los sobres van en el libro) */
(window.CASOS=window.CASOS||{})[6]={
 "n": 6,
 "titulo": "El silencio del payaso",
 "limitMin": 120,
 "music": "ambiente-c6.mp3",
 "hero": "img/c6.jpg",
 "decl": {
  "ramiro": {
   "who": "Ramiro Godoy",
   "role": "actor · tomada a la 01:00",
   "text": "Estuve en escena todo el final del segundo acto, sentado en el banco del parque, como manda la obra. El payaso no se mueve hasta el apagón. Pregunten a cualquiera.",
   "file": "c6-ramiro.mp3",
   "need": null
  },
  "elena": {
   "who": "Elena Vega",
   "role": "primera actriz · tomada a la 01:00",
   "text": "Estuve en escena desde las 23:40 hasta el apagón: es el final de mi gran escena. En esa escena el payaso está sentado en su banco, de espaldas a mí, y yo ni lo miro ni lo toco. Sí, discutí con Leandro, ¿y qué? Discutíamos en cada estreno.",
   "file": "c6-elena.mp3",
   "need": null
  },
  "martin": {
   "who": "Martín Ferraz",
   "role": "hijo · tomada a la 01:00",
   "text": "Estaba en el bar del teatro, en la planta baja, cerrando la caja del intervalo con el barman. Ahí escuché los gritos.",
   "file": "c6-martin.mp3",
   "need": null
  },
  "irene": {
   "who": "Irene Solís",
   "role": "directora de escena · tomada a la 01:00",
   "text": "Disparé el trueno a las 00:00 en punto, como dice la hoja de efectos. Desde la cabina veía el escenario: el payaso estaba en su banco, quieto, como siempre. El palco de Leandro no lo veo desde ahí.",
   "file": "c6-irene.mp3",
   "need": null
  },
  "joel": {
   "who": "Joel Ríos",
   "role": "declaración · 02:30",
   "text": "Ramiro me dijo que era una broma. A las 23:45 me avisó con dos golpecitos en la puerta del camarín 3. Me puse el traje B y la máscara, entré por la izquierda y me senté en el banco. Él salió por el pasillo de camarines con el traje A puesto. No me moví hasta el apagón. Con el trueno, me fui por detrás del telón. Cuando escuché los gritos, entendí que no era ninguna broma.",
   "file": "c6-joel.mp3",
   "need": "p2"
  }
 },
 "gates": {
  "2": {
   "q": "¿Cuántos minutos dura el segundo acto, desde que comienza hasta el gran trueno?",
   "help": "Se escribe solo el número de minutos.",
   "ph": "MINUTOS",
   "inm": "numeric",
   "ans": [
    "30",
    "TREINTA"
   ]
  },
  "3": {
   "q": "¿Cuántos centímetros más alto es Joel Ríos que Ramiro Godoy?",
   "help": "Se escribe solo el número de centímetros.",
   "ph": "CM",
   "inm": "numeric",
   "ans": [
    "17",
    "DIECISIETE"
   ]
  }
 },
 "hints": [
  [
   "Dónde mirar",
   "La hoja de vestuario dice que esa noche había dos trajes de payaso y dos personas para usarlos."
  ],
  [
   "Qué contradicción buscar",
   "Conviene comparar la altura de la máscara en el video con la estatura de los actores en el programa de mano."
  ],
  [
   "Casi la respuesta",
   "La puerta de abajo de la escalera de servicio se abrió dos veces con la llave del camarín 1: una antes de que \"el payaso\" se sentara y otra justo después del apagón."
  ]
 ],
 "acusar": {
  "c": {
   "t": "Culpable",
   "opts": [
    "Ramiro Godoy · actor",
    "Elena Vega · primera actriz",
    "Martín Ferraz · hijo",
    "Irene Solís · directora de escena"
   ],
   "ok": 0
  },
  "m": {
   "t": "Móvil",
   "opts": [
    "Heredar el teatro como hijo de Leandro",
    "Evitar que Leandro revelara que falsificó una firma",
    "Leandro iba a vender el teatro para hacerlo hotel y Ramiro ya estaba fuera de la próxima temporada",
    "Ocultar un robo de la caja del teatro"
   ],
   "ok": 2
  },
  "t": {
   "t": "Método",
   "opts": [
    "Subió al palco a las 23:49 y lo empujó cuando volvió la luz tras el trueno",
    "Manipuló la baranda del palco días antes para que cediera",
    "Hizo que Joel lo reemplazara en el banco, subió al palco con la llave de su camarín y lo empujó durante el apagón",
    "Lo empujó desde la escalera de servicio y bajó al escenario antes del apagón"
   ],
   "ok": 2
  }
 },
 "solucion": "<p><strong>Culpable:</strong> Ramiro Godoy, el actor del payaso Silencio.</p>\n<p><strong>Móvil:</strong> Leandro iba a vender el Teatro Fénix el lunes para convertirlo en hotel: la compañía se disolvía y Ramiro, que ya había quedado fuera de la próxima temporada, perdía el lugar donde había trabajado treinta años (Documento 11).</p>\n<p><strong>Método:</strong></p>\n<ol>\n<li>Convenció al suplente, Joel, de una \"broma\": a las 23:45 Joel se puso el traje B y se sentó en el banco del parque en su lugar (Documentos 10 y 13). Como el personaje es mudo y usa máscara, nadie notó el cambio.</li>\n<li>A las <strong>23:49</strong>, con la llave de su camarín, Ramiro abrió la escalera de servicio y subió al palco n.º 1 con el traje A (Documento 9).</li>\n<li>A las <strong>00:00</strong>, durante los 20 segundos de oscuridad del trueno, empujó a Leandro por encima de la baranda (Documento 6). Dejó maquillaje blanco en la baranda y se le enganchó un rombo del traje en la escalera (Documentos 14 y 15).</li>\n<li>A las <strong>00:02</strong> volvió a pasar por la puerta de abajo y se encerró en su camarín.</li>\n</ol>\n<p><strong>La prueba de la altura:</strong> en el video, la máscara del payaso sentado llega a la ventana pintada, algo que solo logra una persona de 1,80 m o más. Ramiro mide 1,68 m; Joel, 1,85 m (Documentos 7 y 8).</p>\n<p><strong>Por qué no fueron los demás:</strong></p>\n<ul>\n<li><strong>Elena</strong> estuvo en escena desde las 23:40 hasta el apagón, a la vista del público y de la cámara.</li>\n<li><strong>Martín</strong> estuvo en el bar con el barman de 23:40 a 00:01 (Documento 12).</li>\n<li><strong>Irene</strong> estaba en la cabina disparando el efecto a la hora prevista, lejos del palco.</li>\n<li><strong>Joel</strong> fue el doble, pero no subió al palco: estuvo en el banco hasta el apagón, como muestra el video.</li>\n</ul>\n<p><em>Seis casos, y en todos aparece el mismo notario. Ya tienen las seis palabras: abran el Final.</em></p>",
 "palabra": "NOCHE",
 "retos": [
  {
   "t": "Los palcos del teatro",
   "q": "El teatro tiene 4 pisos de palcos y cada piso tiene 5 palcos. En cada palco caben 6 personas. ¿Cuántas personas caben en todos los palcos?",
   "ans": [
    "120"
   ],
   "help": "Se multiplican los pisos por los palcos de cada piso, y luego por las personas de cada palco.",
   "ph": "000",
   "inm": "numeric",
   "need": null
  },
  {
   "t": "La nota del telón",
   "q": "Detrás del telón hay una nota con una palabra cifrada: VGEGYU. La pista dice: «la A se escribe G». Cada letra se corrió el mismo número de lugares en el alfabeto. ¿Qué palabra es?",
   "ans": [
    "PAYASO"
   ],
   "help": "Para descifrar, se retroceden 6 letras cada vez: la V vuelve a ser P.",
   "ph": "PALABRA",
   "inm": "text",
   "need": null
  },
  {
   "t": "La oscuridad del trueno",
   "q": "El apagón del trueno dura 20 segundos en cada función. Si la temporada tiene 30 funciones, ¿cuántos minutos de oscuridad suma el trueno en toda la temporada?",
   "ans": [
    "10"
   ],
   "help": "Se calculan los segundos totales (20 por 30) y se convierten a minutos.",
   "ph": "00",
   "inm": "numeric",
   "need": "e2"
  }
 ]
};
