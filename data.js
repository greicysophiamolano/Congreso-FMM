// Coordenadas en una cuadrícula de 1000 x 1067 (proporción del mapa original).
// [x1, y1, x2, y2]
window.MAPA = {
  zonas: [
    { id: "naturaleza", nombre: "Naturaleza y biodiversidad", color: "#7cc576", box: [18, 92, 252, 289],
      texto: "Montañas, río, finca y mirador: el territorio verde que las y los estudiantes quieren cuidar.",
      relacion: ["Biodiversidad", "Cuidar y entender los espacios"] },
    { id: "saber", nombre: "Barrio del saber", color: "#5b8fd6", box: [266, 92, 494, 289],
      texto: "Biblioteca, universidad, escuela y colegio inclusivo: aprender es un derecho para todas y todos.",
      relacion: ["Construir colegios inclusivos y mejorar el sistema educativo", "Inclusión"] },
    { id: "bienestar", nombre: "Barrio del bienestar", color: "#e5679a", box: [509, 92, 737, 289],
      texto: "Hospital, psicología y salud mental, centro de salud, centro de rehabilitación y veterinaria.",
      relacion: ["Salud mental", "“Psicología, porque no todo tiene que estar bien”"] },
    { id: "hogares", nombre: "Hogares y familias", color: "#e58a3c", box: [18, 290, 252, 463],
      texto: "Las casas de nuestras familias: el primer lugar donde se aprende a cuidar y a convivir.",
      relacion: ["Amor al prójimo", "Convivir, generar confianza y trabajar en equipo"] },
    { id: "plaza", nombre: "Plaza de la participación", color: "#8a63c9", box: [266, 290, 494, 463],
      texto: "Salón comunal, consejos juveniles, líderes sociales y casa de la justicia: el corazón donde se decide en comunidad.",
      relacion: ["“Salón comunal: donde todas las opiniones cuentan”", "“Reunir a todos para saber qué quieren hacer”"] },
    { id: "comercio", nombre: "Comercio y emprendimiento", color: "#d9a520", box: [509, 290, 737, 463],
      texto: "Tienda del barrio, emprendimientos juveniles, banco, cafetería y policía amiga.",
      relacion: ["Financiar espacios de recreación, formación y participación"] },
    { id: "juego", nombre: "Juego, deporte y cultura", color: "#2aa6a0", box: [18, 478, 494, 651],
      texto: "Piscina, laguna, parque infantil, cancha, teatro y museo: espacios para jugar, crear y expresarse.",
      relacion: ["“Expresar arte, perder el miedo”"] },
    { id: "pista", nombre: "Pista de motos y carros", color: "#6b6b7a", box: [509, 478, 737, 651],
      texto: "Una pista para la recreación sobre ruedas, también imaginada por las y los estudiantes.",
      relacion: [] }
  ],

  lugares: [
    { nombre: "Montañas y río", zona: "naturaleza", box: [60, 105, 245, 205] },
    { nombre: "Finca", zona: "naturaleza", box: [20, 220, 82, 289] },
    { nombre: "Mirador", zona: "naturaleza", box: [192, 210, 245, 284] },
    { nombre: "Biblioteca", zona: "saber", box: [270, 115, 362, 200] },
    { nombre: "Universidad", zona: "saber", box: [372, 115, 492, 196] },
    { nombre: "Colegio inclusivo", zona: "saber", box: [270, 202, 388, 282], frase: "Construir colegios inclusivos y mejorar el sistema educativo" },
    { nombre: "Escuela", zona: "saber", box: [390, 196, 492, 282] },
    { nombre: "Hospital", zona: "bienestar", box: [510, 112, 604, 212] },
    { nombre: "Psicología y salud mental", zona: "bienestar", box: [620, 110, 730, 212], frase: "“Psicología, porque no todo tiene que estar bien”" },
    { nombre: "Centro de rehabilitación", zona: "bienestar", box: [508, 214, 598, 286] },
    { nombre: "Centro de salud", zona: "bienestar", box: [592, 216, 664, 276] },
    { nombre: "Veterinaria", zona: "bienestar", box: [665, 220, 732, 276] },
    { nombre: "Casas de nuestras familias", zona: "hogares", box: [105, 310, 252, 462] },
    { nombre: "Salón comunal", zona: "plaza", box: [333, 308, 432, 390], frase: "“Salón comunal: donde todas las opiniones cuentan”" },
    { nombre: "Consejos juveniles", zona: "plaza", box: [270, 362, 346, 424], frase: "“Reunir a todos para saber qué quieren hacer”" },
    { nombre: "Líderes sociales", zona: "plaza", box: [418, 358, 490, 424] },
    { nombre: "Casa de la justicia", zona: "plaza", box: [338, 390, 420, 462] },
    { nombre: "Tienda del barrio", zona: "comercio", box: [510, 306, 582, 370] },
    { nombre: "Emprendimientos juveniles", zona: "comercio", box: [584, 314, 728, 370] },
    { nombre: "Banco", zona: "comercio", box: [510, 382, 588, 462] },
    { nombre: "Cafetería", zona: "comercio", box: [592, 382, 664, 462] },
    { nombre: "Policía amiga", zona: "comercio", box: [665, 382, 732, 462] },
    { nombre: "Piscina", zona: "juego", box: [138, 492, 240, 574] },
    { nombre: "Laguna", zona: "juego", box: [36, 556, 160, 651] },
    { nombre: "Parque infantil", zona: "juego", box: [138, 576, 250, 651] },
    { nombre: "Cancha · Torneo de fútbol", zona: "juego", box: [272, 492, 402, 651] },
    { nombre: "Teatro", zona: "juego", box: [404, 492, 494, 586], frase: "“Expresar arte, perder el miedo”" },
    { nombre: "Museo", zona: "juego", box: [404, 586, 494, 651] },
    { nombre: "Pista de motos y carros", zona: "pista", box: [512, 496, 732, 640] }
  ],

  personas: ["Niñas", "Niños", "Estudiantes", "Consejos juveniles", "Mamás", "Papás", "Personas mayores",
    "Campesinos · zona rural", "Profesores", "Médicos y salud", "Psicólogas", "Personas con discapacidad",
    "Líderes sociales", "Jueces", "Policía amiga", "Artistas y DJ", "Diversidad LGBTIQ+", "Deportistas"],
  personasBox: [12, 722, 988, 838],

  valores: ["Igualdad", "Respeto", "Libertad", "Equidad", "Empatía", "Paciencia", "Amor al prójimo", "Inclusión",
    "Diálogo", "Confianza", "Solidaridad", "No al racismo", "Respeto a la diversidad · LGBTIQ+", "Salud mental", "Biodiversidad"],

  lider: ["Escucha activamente", "Es empático y paciente", "Es respetuoso y honesto", "Es solidario y colaborador",
    "Guía y ayuda a la gente", "Da buen ejemplo", "Es tolerante, amable y responsable", "Trabaja por los demás"],

  compromisos: ["Escuchar a los demás sin juzgar", "Incluir a todos", "Tomar decisiones que beneficien a todos",
    "Generar espacios seguros para la libre expresión", "Cuidar y entender los espacios",
    "Cuidar a las personas sin esperar algo a cambio", "Acoger a las personas vulnerables respetando su integridad",
    "Construir colegios inclusivos y mejorar el sistema educativo", "Financiar espacios de recreación, formación y participación",
    "Convivir, generar confianza y trabajar en equipo", "Cumplir las cosas propuestas"],

  voces: [
    "Salón comunal: donde todas las opiniones cuentan", "Psicología, porque no todo tiene que estar bien",
    "Respetar, expresar arte, perder el miedo", "Cuidar a las personas sin esperar algo a cambio",
    "Tener en cuenta a cada una de las personas y sus necesidades para apoyarlas", "Escuchar sin juzgar",
    "Reunir a todos para saber qué quieren hacer", "Generar espacios seguros para la libre expresión",
    "Acoger a personas vulnerables respetando su integridad", "Escuchar las necesidades de la comunidad y buscar soluciones",
    "Tomar decisiones que sean de beneficio para todos", "Amor a Dios y al prójimo",
    "Empatía, paciencia, amor", "Respeto. No al racismo", "Convivir y generar confianza",
    "Ayudar a las personas mayores", "Igualdad, respeto, libertad",
    "Un líder es una persona empática, que escucha sin juzgar, comprensiva, amable, capaz de guiarnos y escucharnos, perseverante"
  ],
  vocesBox: { cols: [[16, 172], [180, 336], [344, 500], [506, 662], [668, 824], [830, 986]], rows: [[872, 930], [934, 980], [984, 1050]] },

  tarjetas: [
    { id: "valores", titulo: "Los valores de nuestra comunidad", box: [750, 90, 987, 224] },
    { id: "lider", titulo: "Así es un líder para todas las personas", box: [750, 230, 987, 330] },
    { id: "compromisos", titulo: "Lo que nos comprometemos a hacer", box: [750, 336, 987, 652] },
    { id: "cifra", titulo: "≈ 1.200 estudiantes construyeron el mural", box: [674, 16, 822, 79] },
    { id: "colegios", titulo: "Colegios públicos y privados", box: [826, 16, 987, 79] }
  ]
};
