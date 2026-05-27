import { image } from "framer-motion/client";

const activities = [

/* 1 */
{
  text: "No tengo ganas de presentarme.", 
  image: "/imagesact/q1.png",
  audioQuestion: "/audio/q2/q2_2.mp3",
  alternatives: [
    { text: "I don't know how to introduce myself.", correct: false },
    { text: "I don't feel like introducing myself.", correct: true },
  ]
},

/* 2 */
{
  text: "Acabo de cumplir 24.",
  image: "/imagesact/q2.png",
  audioQuestion: "/audio/q4/q4_1.mp3",
  alternatives: [
    { text: "Im 24.", correct: false },
    { text: "I just turned 24.", correct: true },
  ]
},

/* 3 */
{
  text: "A que te dedicas?",
  image: "/imagesact/q3.png",
  audioQuestion: "/audio/q5/q5.mp3",
  alternatives: [
    { text: "What are you doing in the living room?", correct: false },
    { text: "What do you do for a living?", correct: true },
  ]
},

/* 4 */
{
  text: "Estoy viendo qué hacer.",
  image: "/imagesact/q4.png",
  audioQuestion: "/audio/q5/q5_3.mp3",
  alternatives: [
    { text: "I'm figuring out what to do.", correct: true },
    { text: "I have to make figures.", correct: false },
  ]
},

/* 5 */
{
  text: "No, vengo de visita.",
  image: "/imagesact/q5.png",
  audioQuestion: "/audio/q7/q7_2.mp3",
  alternatives: [
    { text: "I'm with a visitor.", correct: false },
    { text: "I'm here on a visit.", correct: true },
  ]
},

/* 6 */
{
  text: "Creo que sí.",
  audioQuestion: "/audio/q10/q10_3.mp3",
  image: "/imagesact/q6.png",
  alternatives: [
    { text: "I think so.", correct: true },
    { text: "I think not.", correct: false },
  ]
},

/* 7 */
{
  text: "Creo que cuesta menos de dos euros.",
  image: "/imagesact/q7.png",
  audioQuestion: "/audio/q11/q11_3.mp3",
  alternatives: [
    { text: "I think it costs less than two euros.", correct: true },
    { text: "I think it costs more than two euros.", correct: false },
  ]
},

/* 8 */
{
  text: "Estuvo en oferta la semana pasada.",
  image: "/imagesact/q8.png",
  audioQuestion: "/audio/q17/q17_3.mp3",
  alternatives: [
    { text: "It was on sale last week.", correct: true },
    { text: "It was on the store last week.", correct: false },
  ]
},

/* 9 */
{
  text: "¿Tienes cambio para este billete?",
  image: "/imagesact/q9.png",
  audioQuestion: "/audio/q18/q18.mp3",
  alternatives: [
    { text: "Do you have change for this bill?", correct: true },
    { text: "Do you have coins to change? ", correct: false },
  ]
},

/* 10 */
  {
    text: "Depende del tamaño del producto.",
    image: "/imagesact/q10.png",
    audioQuestion: "/audio/q19/q19_3.mp3",
    alternatives: [
      { text: "It depends on the origin of the product.", correct: false },
      { text: "It depends on the size of the product.", correct: true },
    ]
  },
  {
    text: "Cerramos temprano por feriado.",
    image: "/imagesact/q11.png",  
    audioQuestion: "/audio/q20/q20_2.mp3",
    alternatives: [
      { text: "We close early due to the holiday.", correct: true },
      { text: "We close early due to my birthday.", correct: false },
    ]
  },
  {
    text: "Lo siento, estamos completos.",
    image: "/imagesact/q12.png",
    audioQuestion: "/audio/q21/q21_2.mp3",
    alternatives: [
      { text: "I'm sorry, we're checking the book.", correct: false },
      { text: "I'm sorry, we're fully booked.", correct: true },
    ]
  },
  {
    text: "No hacemos cambios en la receta.",
    image: "/imagesact/q13.png",
    audioQuestion: "/audio/q24/q24_2.mp3",
    alternatives: [
      { text: "We don't  make changes to the recipe.", correct: true },
      { text: "We don't make changes in the reservation.", correct: false },
    ]
  },
  {
    text: "No, debes dejar propina aparte.",
    image: "/imagesact/q14.png",
    audioQuestion: "/audio/q27/q27_2.mp3",
    alternatives: [
      { text: "No, you should leave the tip separately.", correct: true },
      { text: "You could leave the tip separately.", correct: false },
    ]
  },
  {
    text: "Soy enfermera en un hospital.",
    image: "/imagesact/q15.png",
    audioQuestion: "",
    alternatives: [
      { text: "A que te dedicas?", correct: true },
      { text: "Te gusta tu trabajo?", correct: false },
    ]
  },
  {
    text: "trabajo",
    audioQuestion: "/audio/q58/q58_2.mp3",
    image: "/imagesact/q16.png",
    alternatives: [
      { text: "hobby", correct: false },
      { text: "empleo", correct: true },
    ]
  },
  {
    text: "extraño",
    image: "/imagesact/q17.png",
    audioQuestion: "/audio/q49/q49_3.mp3",
    alternatives: [
      { text: "no muy bien", correct: true },
      { text: "bien", correct: false },
    ]
  },
  {
    text: "grande",
    image: "/imagesact/q18.png",
    audioQuestion: "/audio/q71/q71_1.mp3",
    alternatives: [
      { text: "amplio", correct: true },
      { text: "pequeño", correct: false },
    ]
  },
  {
    text: "departamento",
    image: "/imagesact/q19.png",
    audioQuestion: "/audio/q73/q73_2.mp3",
    alternatives: [
      { text: "piso", correct: true },
      { text: "casa", correct: false },
    ]
  },
  {
    text: "varias veces",
    image: "/imagesact/q20.png",
    audioQuestion: "/audio/q10/q10_2.mp3",
    alternatives: [
      { text: "una vez", correct: false },
      { text: "algunas veces", correct: true },
    ]
  },
  {
    text: "necesario",
    image: "/imagesact/q21.png",
    audioQuestion: "/audio/q54/q54_3.mp3",
    alternatives: [
      { text: "requerido", correct: true },
      { text: "innecesario", correct: false },
    ]
  },
  {
    text: "cerca",
    image: "/imagesact/q22.png",
    audioQuestion: "/audio/q72/q72_2.mp3",
    alternatives: [
      { text: "cercano", correct: true },
      { text: "lejano", correct: false },
    ]
  },
  {
    text: "campo",
    image: "/imagesact/q23.png",
    audioQuestion: "/audio/q85/q85_1.mp3",
    alternatives: [
      { text: "ciudad", correct: false },
      { text: "zona rural", correct: true },
    ]
  },
  {
    text: "bien",
    image: "/imagesact/q24.png",
    audioQuestion: "/audio/q88/q88_3.mp3",
    alternatives: [
      { text: "OK", correct: true },
      { text: "mal", correct: false },
    ]
  },
  {
    text: "agradable",
    image: "/imagesact/q25.png",
    audioQuestion: "/audio/q89/q89_1.mp3",
    alternatives: [
      { text: "bueno", correct: true },
      { text: "malo", correct: false },
    ]
  },
  {
    text: "aunque",
    image: "/imagesact/q26.png",
    audioQuestion: "/audio/q92/q92_3.mp3",
    alternatives: [
      { text: "a pesar de", correct: true },
      { text: "porque", correct: false },
    ]
  },
  {
    text: "mismo",
    image: "/imagesact/q27.png",
    audioQuestion: "/audio/q55/q55_1.mp3",
    alternatives: [
      { text: "idéntico / igual", correct: true },
      { text: "diferente", correct: false },
    ]
  },
  {
    text: "salgo",
    image: "/imagesact/q28.png",
    audioQuestion: "/audio/q78/q78_3.mp3",
    alternatives: [
      { text: "dentro / quedarme en casa", correct: false },
      { text: "pasear", correct: true },
    ]
  },
  {
    text: "hermanos",
    image: "/imagesact/q29.png",
    audioQuestion: "/audio/q69/q69_3.mp3",
    alternatives: [
      { text: "primos", correct: false },
      { text: "hermanos y hermanas", correct: true },
    ]
  },
  {
    text: "cómodo",
    image: "/imagesact/q30.png",
    audioQuestion: "/audio/q67/q67_2.mp3",
    alternatives: [
      { text: "a gusto", correct: true },
      { text: "incómodo", correct: false },
    ]
  }
];

export default activities;