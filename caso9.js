/* Datos de la Trilogía Escape Room · aventura 2 (caso 9). Generado con construir_trilogia.py */
(window.CASOS=window.CASOS||{})[9]={
 "n": 9,
 "tipo": "escape",
 "serie": "tri",
 "aventura": 2,
 "titulo": "El Archivo Confidencial",
 "genero": "Noir",
 "limitMin": 40,
 "music": "ambiente-c9.mp3",
 "hero": "img/c9.jpg",
 "intro": "Arkham, 1948. Archivo municipal, una tarde de lluvia. Alguien forzó el cajón del archivero y se llevó un expediente confidencial. El detective Elías Vance dejó sobre su escritorio la cinta del dictado, el libro de cuentas y una carta amenazante antes de desaparecer.",
 "clue": {
  "kind": "rafagas",
  "data": [
   1,
   9,
   2,
   8
  ]
 },
 "pasos": [
  {
   "k": 1,
   "kick": "Paso 1 · Calibrar el mazo",
   "titulo": "Calibrar el mazo",
   "texto": "Se convierte el valor impreso de las cartas con la regla de conversión de la Aventura 2 (primera página de la aventura, en el libro). Se escribe el valor ya convertido de la Carta 02 y de la Carta 03.",
   "campos": [
    {
     "l": "Carta 02 convertida",
     "ph": "Número"
    },
    {
     "l": "Carta 03 convertida",
     "ph": "Número"
    }
   ],
   "resp": [
    "32",
    "14"
   ],
   "pistas": [
    "El valor impreso está en la esquina de cada carta, y la regla de conversión, en la primera página de la Aventura 2 del libro.",
    "La regla se aplica a cada carta por separado: primero se multiplica y después se resta."
   ],
   "audio": false,
   "trans": null
  },
  {
   "k": 2,
   "kick": "Paso 2 · Libro y Cartas 02 y 03",
   "titulo": "Abrir el cajón",
   "texto": "Se usa la nota del cajón (libro, paso 2; con atención a la que está tachada) y los valores convertidos de la Carta 02 y de la Carta 03. Se escribe el número que abre el cajón.",
   "campos": [
    {
     "l": "Número del cajón",
     "ph": "Número"
    }
   ],
   "resp": [
    "82"
   ],
   "pistas": [
    "La nota vigente es la que no está tachada. Habla de un «objeto» y de un «documento»: se asocian con las cartas 02 y 03.",
    "El triple se aplica a una sola de las dos cartas; el valor de la otra se resta."
   ],
   "audio": false,
   "trans": null
  },
  {
   "k": 3,
   "kick": "Paso 3 · Carta 04",
   "titulo": "Escuchar la cinta",
   "texto": "Se reproduce la cinta. La Carta 04 trae dos reglas: se elige la que corresponde al número del cajón (par o impar) y se escribe el número de cuatro dígitos.",
   "campos": [
    {
     "l": "Número de la cinta",
     "ph": "4 dígitos"
    }
   ],
   "resp": [
    "1928"
   ],
   "pistas": [
    "Se separan las ráfagas por los silencios largos. Después se ve si el número del cajón es par o impar: eso dice qué regla de la Carta 04 aplicar.",
    "Son cuatro ráfagas y la primera tiene un solo golpe."
   ],
   "audio": true,
   "trans": "La cinta tiene cuatro ráfagas de golpes: de 1, 9, 2 y 8 golpes."
  },
  {
   "k": 4,
   "kick": "Paso 4 · Libro",
   "titulo": "Señalar al culpable",
   "texto": "Con los documentos del caso y la fotografía del reloj del archivo (libro), se deduce quién forzó el cajón del archivero. Se escribe su apellido.",
   "campos": [
    {
     "l": "Apellido del culpable",
     "ph": "Apellido"
    }
   ],
   "resp": [
    "HALE"
   ],
   "pistas": [
    "La fotografía del reloj dice a qué hora se forzó el cajón. Primero, quién podía estar dentro del edificio a esa hora: se cruzan el registro del portero con las coartadas. Después, de los que quedan, se mira quién tiene motivo y quién tiene acceso a la tinta violeta.",
    "Montalvo tiene un recibo y un camarero que lo ubican en otro lugar, y Lorca estaba en su imprenta. Entre los que sí estaban dentro, uno había pagado su deuda y no tenía acceso a la tinta."
   ],
   "audio": false,
   "trans": null
  },
  {
   "k": 5,
   "kick": "Paso 5 · Carta 05",
   "titulo": "Abrir la caja fuerte",
   "texto": "Carta 05: se escriben las tres primeras letras del apellido seguidas del valor convertido de la Carta 05, sin espacios.",
   "campos": [
    {
     "l": "Clave de la caja fuerte",
     "ph": "Letras y número"
    }
   ],
   "resp": [
    "HAL50"
   ],
   "pistas": [
    "La Carta 05 pide dos cosas: una parte del apellido del paso 4 y un valor convertido.",
    "Se convierte el valor impreso de la Carta 05 con la misma regla del paso 1."
   ],
   "audio": false,
   "trans": null
  }
 ],
 "retos": [
  {
   "t": "Libro de cuentas",
   "q": "Libro de cuentas (libro): Ibarra debía $40.000, abonó $12.000 el 1 de marzo y pagó el resto el 12 de marzo. ¿Cuánto pagó el 12 de marzo? Solo el número.",
   "ans": [
    "28000",
    "28.000"
   ],
   "ph": "MONTO",
   "inm": "numeric",
   "reward": "Dato de la misión: el 12 de marzo la deuda de Ibarra quedó saldada, dos semanas antes del robo.",
   "need": null,
   "help": "Se revisan los datos del dossier del caso, en el libro."
  },
  {
   "t": "Registro del portero",
   "q": "Registro del portero (libro): el archivo estuvo vacío desde que Cortés salió hasta que volvió. ¿Quién entró al edificio durante ese tiempo? Una palabra.",
   "ans": [
    "imprentero",
    "el imprentero",
    "lorca"
   ],
   "ph": "PALABRA",
   "inm": "text",
   "reward": "Dato de la misión: el imprentero estuvo en el edificio esa tarde; conviene recordar qué tinta vende y dónde estaba antes.",
   "need": null,
   "help": "Se revisan los datos del dossier del caso, en el libro."
  }
 ],
 "solucion": "<p><strong>Paso 1:</strong> regla impreso × 3 − 10 → Carta 02 = 32 · Carta 03 = 14 · Carta 05 = 50.</p><p><strong>Paso 2:</strong> nota vigente: 3 × 32 − 14 = 82.</p><p><strong>Paso 3:</strong> 82 es par → regla A → 1928 (ráfagas de 1, 9, 2 y 8 golpes).</p><p><strong>Paso 4:</strong> HALE.</p><p><strong>Paso 5:</strong> HAL50.</p><p><strong>Retos:</strong> Ibarra pagó $28.000 · entró el imprentero.</p>",
 "decl": {
  "ibarra": {
   "who": "Ibarra",
   "role": "socio de Cortés · declaración",
   "file": "c9-ibarra.mp3",
   "need": "s3",
   "text": "Salí del edificio a las 18:30 y me fui a mi pensión."
  },
  "montalvo": {
   "who": "Montalvo",
   "role": "rival político de Cortés · declaración",
   "file": "c9-montalvo.mp3",
   "need": "s3",
   "text": "Estuve en el Club Jazz desde las 18:30 hasta las 19:30."
  },
  "lorca": {
   "who": "Lorca",
   "role": "imprentero · declaración",
   "file": "c9-lorca.mp3",
   "need": "s3",
   "text": "Estuve en mi imprenta hasta las 19:00; después llevé la tinta al archivo."
  },
  "hale": {
   "who": "Clara Hale",
   "role": "secretaria de Cortés · declaración",
   "file": "c9-hale.mp3",
   "need": "s3",
   "text": "Estuve en mi escritorio, en el piso de abajo. Cortés me dejó trabajando y no oí nada."
  }
 }
};
