/* Datos de la Trilogía Escape Room · aventura 3 (caso 10). Generado con construir_trilogia.py */
(window.CASOS=window.CASOS||{})[10]={
 "n": 10,
 "tipo": "escape",
 "serie": "tri",
 "aventura": 3,
 "titulo": "La Noche del Ritual",
 "genero": "Terror gótico",
 "limitMin": 45,
 "music": "ambiente-c10.mp3",
 "hero": "img/c10.jpg",
 "intro": "Mausoleo gótico de la familia Blackwood, de noche. El rito de contención debe sellarse antes de que se apague la última vela o las puertas de la cripta no volverán a abrirse.",
 "clue": {
  "kind": "campanas",
  "data": [
   329.63,
   523.25,
   392,
   196,
   261.63
  ]
 },
 "pasos": [
  {
   "k": 1,
   "kick": "Paso 1 · Calibrar el mazo",
   "titulo": "Calibrar el mazo",
   "texto": "Se convierte el valor impreso de las cartas con la regla de conversión de la Aventura 3 (primera página de la aventura, en el libro). Se escribe el valor ya convertido de la Carta 02 y de la Carta 03.",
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
    "14",
    "11"
   ],
   "pistas": [
    "El valor impreso está en la esquina de cada carta, y la regla de conversión, en la primera página de la Aventura 3 del libro.",
    "La regla se aplica a cada carta por separado: esta vez hay una división."
   ],
   "audio": false,
   "trans": null
  },
  {
   "k": 2,
   "kick": "Paso 2 · Libro, plano y Cartas 02 y 03",
   "titulo": "Invocar la resonancia",
   "texto": "Se usa la inscripción del candelabro (libro, paso 2), la foto del altar y los valores convertidos de la Carta 02 y de la Carta 03. Se escribe el número de resonancia.",
   "campos": [
    {
     "l": "Número de resonancia",
     "ph": "Número"
    }
   ],
   "resp": [
    "70"
   ],
   "pistas": [
    "La inscripción nombra un «cáliz» y un «códice» (cartas 02 y 03) y pide restar las velas apagadas: se cuentan en la foto del altar.",
    "Primero se suma, luego se multiplica por tres y recién al final se resta."
   ],
   "audio": false,
   "trans": null
  },
  {
   "k": 3,
   "kick": "Paso 3 · Carta 04",
   "titulo": "Descifrar las campanas",
   "texto": "Se reproducen las campanadas. La Carta 04 trae dos escalas: se elige la que corresponde al número del paso 2 (par o impar) y se escribe la palabra.",
   "campos": [
    {
     "l": "Palabra de las campanas",
     "ph": "5 letras"
    }
   ],
   "resp": [
    "UMBRA"
   ],
   "pistas": [
    "Los cinco tañidos son de distinta altura. La Carta 04 tiene una escala A y una escala B: la paridad del número del paso 2 decide cuál usar.",
    "Se ubica cada tañido en la escala, de grave a aguda, y se leen las letras en el orden en que suenan."
   ],
   "audio": true,
   "trans": "Suenan cinco campanadas de distinta altura. Ordenadas de la más grave (1.ª) a la más aguda (5.ª), aparecen así: 3.ª, 5.ª, 4.ª, 1.ª, 2.ª."
  },
  {
   "k": 4,
   "kick": "Paso 4 · Libro",
   "titulo": "Ordenar el rito",
   "texto": "Con los versos del códice (libro), se deduce el orden en que deben arder los cuatro elementos (L luz · S sombra · F fuego · C ceniza). Se escriben las cuatro letras en orden.",
   "campos": [
    {
     "l": "Orden del rito",
     "ph": "4 letras"
    }
   ],
   "resp": [
    "FCLS"
   ],
   "pistas": [
    "Cada verso impone una condición sobre la posición de un elemento. Conviene empezar por la ceniza.",
    "La ceniza no puede ser primera ni última, y el fuego arde antes que ella: solo quedan dos lugares posibles para la ceniza. Se prueban los dos con los demás versos."
   ],
   "audio": false,
   "trans": null
  },
  {
   "k": 5,
   "kick": "Paso 5 · Carta 05",
   "titulo": "Sellar la cripta",
   "texto": "Carta 05: se escriben las cuatro letras del paso 4 seguidas del valor convertido de la Carta 05, sin espacios.",
   "campos": [
    {
     "l": "Sello de la cripta",
     "ph": "Letras y número"
    }
   ],
   "resp": [
    "FCLS17"
   ],
   "pistas": [
    "La Carta 05 pide el orden del rito (paso 4) y un valor convertido.",
    "Se convierte el valor impreso de la Carta 05 con la misma regla del paso 1."
   ],
   "audio": false,
   "trans": null
  }
 ],
 "retos": [
  {
   "t": "Las velas del rito",
   "q": "Regla del rito (libro): cada vela arde 15 minutos y se enciende cuando termina la anterior, en el orden del rito deducido en el paso 4. Si la primera se enciende a las 23:10, ¿a qué hora se apaga la vela de la Sombra? Cuatro números, sin dos puntos.",
   "ans": [
    "0010",
    "010"
   ],
   "ph": "0000",
   "inm": "numeric",
   "reward": "Dato de la misión: la vela de la Sombra es la última en apagarse, a las 00:10; el sello debe cerrarse antes.",
   "need": "s4",
   "help": "Se revisan los datos del dossier del caso, en el libro."
  },
  {
   "t": "El libro de lunas",
   "q": "Libro de lunas (libro): el cirio negro solo se enciende con luna nueva. La última luna nueva fue el 3 de octubre y el ciclo lunar dura 29 días. ¿Cuándo es la siguiente? Se escriben día y mes.",
   "ans": [
    "1 de noviembre",
    "1 noviembre",
    "1/11",
    "01/11",
    "1-11",
    "01-11"
   ],
   "ph": "DÍA Y MES",
   "inm": "text",
   "reward": "Dato de la misión: hasta el 1 de noviembre el cirio negro permanece apagado.",
   "need": null,
   "help": "Se revisan los datos del dossier del caso, en el libro."
  }
 ],
 "solucion": "<p><strong>Paso 1:</strong> regla impreso ÷ 2 + 7 → Carta 02 = 14 · Carta 03 = 11 · Carta 05 = 17.</p><p><strong>Paso 2:</strong> (14 + 11) × 3 − 5 velas apagadas = 70.</p><p><strong>Paso 3:</strong> 70 es par → escala A → UMBRA.</p><p><strong>Paso 4:</strong> FCLS (fuego, ceniza, luz, sombra).</p><p><strong>Paso 5:</strong> FCLS17.</p><p><strong>Retos:</strong> la vela de la Sombra se apaga a las 00:10 · la siguiente luna nueva es el 1 de noviembre.</p>"
};
