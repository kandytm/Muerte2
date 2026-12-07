/* Datos de la Trilogía Escape Room · aventura 1 (caso 8). Generado con construir_trilogia.py */
(window.CASOS=window.CASOS||{})[8]={
 "n": 8,
 "tipo": "escape",
 "serie": "tri",
 "aventura": 1,
 "titulo": "Escape de la Estación Orbital",
 "genero": "Ciencia ficción",
 "limitMin": 35,
 "music": "ambiente-c8.mp3",
 "hero": "img/c8.jpg",
 "intro": "Estación Aethel-9, año 2184. Una falla en cascada apagó los módulos uno por uno y la única salida es la cápsula de escape, que se activa con un código en la Carta 05.",
 "clue": {
  "kind": "tonos",
  "data": [
   392,
   784,
   196
  ]
 },
 "pasos": [
  {
   "k": 1,
   "kick": "Paso 1 · Calibrar el mazo",
   "titulo": "Calibrar el mazo",
   "texto": "Se convierte el valor impreso de las cartas con la regla de conversión de la Aventura 1 (primera página de la aventura, en el libro). Se escribe el valor ya convertido de la Carta 02 y de la Carta 03.",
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
    "24",
    "12"
   ],
   "pistas": [
    "El valor impreso está en la esquina de cada carta, y la regla de conversión, en la primera página de la Aventura 1 del libro.",
    "La regla se aplica a cada carta por separado: primero se multiplica y después se resta."
   ],
   "audio": false,
   "trans": null
  },
  {
   "k": 2,
   "kick": "Paso 2 · Libro, mapa y Cartas 02 y 03",
   "titulo": "Sincronizar el reactor",
   "texto": "Se usa el manual de a bordo (libro, paso 2), el mapa de la estación y los valores convertidos de la Carta 02 y de la Carta 03. Se escribe el número de sincronización.",
   "campos": [
    {
     "l": "Número de sincronización",
     "ph": "Número"
    }
   ],
   "resp": [
    "108"
   ],
   "pistas": [
    "El manual pide una suma, multiplicada por el número de módulos averiados. El mapa de la estación indica con un color cuáles lo están.",
    "Se cuentan solo los módulos en rojo: los de color ámbar están en alerta, pero no averiados."
   ],
   "audio": false,
   "trans": null
  },
  {
   "k": 3,
   "kick": "Paso 3 · Carta 04",
   "titulo": "Descifrar la señal",
   "texto": "Se reproduce la señal. La Carta 04 trae dos tablas: se elige la que corresponde al número del paso 2 (par o impar) y se descifra el código de tres dígitos.",
   "campos": [
    {
     "l": "Código de la señal",
     "ph": "3 dígitos"
    }
   ],
   "resp": [
    "592"
   ],
   "pistas": [
    "Son tres tonos. La Carta 04 tiene una tabla A y una tabla B: la paridad del número del paso 2 decide cuál usar.",
    "Se mira la última cifra del número del paso 2 para decidir si es par o impar. El orden de los tonos es el orden de los dígitos."
   ],
   "audio": true,
   "trans": "Suenan tres tonos: primero uno medio, luego uno agudo y al final uno grave."
  },
  {
   "k": 4,
   "kick": "Paso 4 · Libro",
   "titulo": "Reconstruir el fallo",
   "texto": "Con el panel de ARIA, el diario de la doctora y el mapa (libro), se deduce el orden en que cayeron los cuatro módulos, del primero al último. Se escriben sus letras (R reactor · S soporte vital · C comunicaciones · L laboratorio).",
   "campos": [
    {
     "l": "Orden de fallo",
     "ph": "4 letras"
    }
   ],
   "resp": [
    "SRLC"
   ],
   "pistas": [
    "Cada pista describe un módulo por lo que hace: la leyenda del mapa dice cuál es cuál. Los sensores y el diario de la doctora son fiables; los mensajes sin verificar de la tripulación, no.",
    "Se arma una tabla de cuatro posiciones y se descarta qué módulo puede ocupar cada lugar. Hay pistas del tipo «antes de», una de «exactamente un módulo entre» y una de «ni primero ni último»."
   ],
   "audio": false,
   "trans": null
  },
  {
   "k": 5,
   "kick": "Paso 5 · Carta 05",
   "titulo": "Abrir la cápsula",
   "texto": "Carta 05: se escriben las letras del paso 4 seguidas del valor convertido de la Carta 05, sin espacios.",
   "campos": [
    {
     "l": "Código de la cápsula",
     "ph": "Letras y número"
    }
   ],
   "resp": [
    "SRLC36"
   ],
   "pistas": [
    "La Carta 05 pide juntar dos cosas: lo que se descubrió en el paso 4 y un valor convertido.",
    "Se convierte el valor impreso de la Carta 05 con la misma regla del paso 1."
   ],
   "audio": false,
   "trans": null
  }
 ],
 "retos": [
  {
   "t": "Dossier de la estación",
   "q": "Dossier de la estación (libro): la reserva de oxígeno alimenta a 4 personas durante 120 minutos. Pasaron 30 minutos con las 4 a bordo y luego 2 salieron en la cápsula. ¿Cuántos minutos de oxígeno les quedan a las 2 que se quedan?",
   "ans": [
    "180",
    "180 minutos"
   ],
   "ph": "MINUTOS",
   "inm": "numeric",
   "reward": "Dato de la misión: con 180 minutos de aire hay margen, pero la cápsula tarda 15 minutos en despegar después de introducir el código.",
   "need": null,
   "help": "Se revisan los datos del dossier del caso, en el libro."
  },
  {
   "t": "Último módulo en apagarse",
   "q": "Panel de ARIA y baterías de respaldo (libro): la primera caída fue a las 02:14 y entre una caída y la siguiente pasaron siempre 9 minutos. Cada módulo se apaga del todo cuando se acaba su batería, contada desde su caída. Con el orden deducido en el paso 4, ¿a qué hora se apagó por completo el último módulo? Cuatro números, sin dos puntos.",
   "ans": [
    "0326",
    "326"
   ],
   "ph": "0000",
   "inm": "numeric",
   "reward": "Dato de la misión: comunicaciones fue el último módulo en apagarse; nadie pudo pedir ayuda desde la estación.",
   "need": "s4",
   "help": "Se revisan los datos del dossier del caso, en el libro."
  }
 ],
 "solucion": "<p><strong>Paso 1:</strong> regla impreso × 2 − 4 → Carta 02 = 24 · Carta 03 = 12 · Carta 05 = 36.</p><p><strong>Paso 2:</strong> (24 + 12) × 3 módulos en rojo = 108.</p><p><strong>Paso 3:</strong> 108 es par → tabla A → 592.</p><p><strong>Paso 4:</strong> orden de caída SRLC (soporte vital, reactor, laboratorio, comunicaciones).</p><p><strong>Paso 5:</strong> SRLC36.</p><p><strong>Retos:</strong> 180 minutos de oxígeno · el último módulo se apagó a las 03:26.</p>",
 "decl": {
  "ramos": {
   "who": "Técnico Ramos",
   "role": "comunicaciones · grabado durante la evacuación",
   "file": "c8-ramos.mp3",
   "need": "s3",
   "text": "¡Comunicaciones cayó primero, lo vi en mi panel!"
  },
  "okoye": {
   "who": "Ingeniera Okoye",
   "role": "reactor · grabado durante la evacuación",
   "file": "c8-okoye.mp3",
   "need": "s3",
   "text": "El reactor se apagó solo, antes que todo lo demás."
  },
  "halvorsen": {
   "who": "Comandante Halvorsen",
   "role": "mando de la estación · grabado durante la evacuación",
   "file": "c8-halvorsen.mp3",
   "need": "s3",
   "text": "No me fío de los paneles. Evacuamos y punto."
  }
 }
};
