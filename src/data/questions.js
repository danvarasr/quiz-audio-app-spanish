const questions = [
  {
    id: 1,
    text: "Hola, ¿Cómo estás?",
translation: "Hi, how are you?",
    image: "/images/q1.jpg",
    audioQuestion: "/audio/q1/q1.mp3",
    alternatives: [
      {
        text: "Muy bien, gracias.",
translation: "Very well, thank you.",
        audio: "/audio/q1/q1_1.mp3",
        correct: true
      },
      {
        text: "No muy bien, la verdad.",
translation: "Not very well, to be honest.",
        audio: "/audio/q1/q1_2.mp3",
        correct: true
      },
      {
        text: "Más o menos.",
translation: "So-so.",
        audio: "/audio/q1/q1_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 2,
    text: "¿Cómo te llamas?",
translation: "What's your name?",
    image: "/images/q2.jpg",
    audioQuestion: "/audio/q2/q2.mp3",
    alternatives: [
      {
        text: "Me llamo Catalina.",
translation: "My name is Catalina.",
        audio: "/audio/q2/q2_1.mp3",
        correct: true
      },
      {
        text: "No tengo ganas de presentarme.",
translation: "I don't feel like introducing myself.",
        audio: "/audio/q2/q2_2.mp3",
        correct: true
      },
      {
        text: "Ya te lo dije antes, ¿no?",
translation: "I already told you before, didn’t I?",
        audio: "/audio/q2/q2_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 3,
    text: "¿De dónde eres?",
translation: "Where are you from?",
    image: "/images/q3.jpg",
    audioQuestion: "/audio/q3/q3.mp3",
    alternatives: [
      {
        text: "Soy de Santiago de Chile.",
translation: "I'm from Santiago de Chile.",
        audio: "/audio/q3/q3_1.mp3",
        correct: true
      },
      {
        text: "Prefiero no hablar de eso.",
translation: "I'd rather not talk about it.",
        audio: "/audio/q3/q3_2.mp3",
        correct: true
      },
      {
        text: "Soy de América.",
translation: "I’m from America.",
        audio: "/audio/q3/q3_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 4,
    text: "¿Cuántos años tienes?",
translation: "How old are you?",
    image: "/images/q4.jpg",
    audioQuestion: "/audio/q4/q4.mp3",
    alternatives: [
      {
        text: "Acabo de cumplir 24.",
translation: "I just turned 24.",
        audio: "/audio/q4/q4_1.mp3",
        correct: true
      },
      {
        text: "No quiero decir mi edad.",
translation: "I don't want to say my age.",
        audio: "/audio/q4/q4_2.mp3",
        correct: true
      },
      {
        text: "¿Cuánto crees que tengo?",
translation: "How old do you think I am?",
        audio: "/audio/q4/q4_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 5,
    text: "¿A qué te dedicas?",
translation: "What do you do for a living?",
    image: "/images/q5.jpg",
    audioQuestion: "/audio/q5/q5.mp3",
    alternatives: [
      {
        text: "Me dedico al diseño gráfico.",
translation: "I work in graphic design.",
        audio: "/audio/q5/q5_1.mp3",
        correct: true
      },
      {
        text: "No hago nada.",
translation: "I don't do anything.",
        audio: "/audio/q5/q5_2.mp3",
        correct: true
      },
      {
        text: "Estoy viendo qué hacer.",
translation: "I'm figuring out what to do.",
        audio: "/audio/q5/q5_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 6,
    text: "¿Hablas inglés?",
translation: "Do you speak English?",
    image: "/images/q6.jpg",
    audioQuestion: "/audio/q6/q6.mp3",
    alternatives: [
      {
        text: "Claro, es mi idioma nativo.",
translation: "Of course, it's my native language.",
        audio: "/audio/q6/q6_1.mp3",
        correct: true
      },
      {
        text: "Solo unas palabras.",
translation: "Just a few words.",
        audio: "/audio/q6/q6_2.mp3",
        correct: true
      },
      {
        text: "Estoy aprendiendo.",
translation: "I'm learning.",
        audio: "/audio/q6/q6_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 7,
    text: "¿Vives aquí?",
translation: "Do you live here?",
    image: "/images/q7.jpg",
    audioQuestion: "/audio/q7/q7.mp3",
    alternatives: [
      {
        text: "Sí, desde hace años.",
translation: "Yes, for years now.",
        audio: "/audio/q7/q7_1.mp3",
        correct: true
      },
      {
        text: "No, vengo de visita.",
translation: "No, I'm here on a visit.",
        audio: "/audio/q7/q7_2.mp3",
        correct: true
      },
      {
        text: "Por ahora sí.",
translation: "For now, yes.",
        audio: "/audio/q7/q7_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 8,
    text: "¿Estás casada?",
translation: "Are you married?",
    image: "/images/q8.jpg",
    audioQuestion: "/audio/q8/q8.mp3",
    alternatives: [
      {
        text: "Sí, me casé hace un año.",
translation: "Yes, I got married a year ago.",
        audio: "/audio/q8/q8_1.mp3",
        correct: true
      },
      {
        text: "No, estoy soltera.",
translation: "No, I'm single.",
        audio: "/audio/q8/q8_2.mp3",
        correct: true
      },
      {
        text: "Estoy conociendo a alguien.",
translation: "I'm seeing someone.",
        audio: "/audio/q8/q8_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 9,
    text: "¿Tienes hijos?",
translation: "Do you have children?",
    image: "/images/q9.jpg",
    audioQuestion: "/audio/q9/q9.mp3",
    alternatives: [
      {
        text: "Sí, tengo dos.",
translation: "Yes, I have two.",
        audio: "/audio/q9/q9_1.mp3",
        correct: true
      },
      {
        text: "No, no tengo.",
translation: "No, I don't.",
        audio: "/audio/q9/q9_2.mp3",
        correct: true
      },
      {
        text: "No es mi prioridad ahora.",
translation: "It's not my priority right now.",
        audio: "/audio/q9/q9_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 10,
    text: "¿Es tu primera vez aquí?",
translation: "Is this your first time here?",
    image: "/images/q10.jpg",
    audioQuestion: "/audio/q10/q10.mp3",
    alternatives: [
      {
        text: "¡Sí! Todo es nuevo para mí.",
translation: "Yes! Everything is new to me.",
        audio: "/audio/q10/q10_1.mp3",
        correct: true
      },
      {
        text: "No, ya he venido varias veces.",
translation: "No, I've been here several times.",
        audio: "/audio/q10/q10_2.mp3",
        correct: true
      },
      {
        text: "Creo que sí.",
translation: "I think so.",
        audio: "/audio/q10/q10_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 11,
    text: "¿Cuánto cuesta esto?",
translation: "How much is this?",
    image: "/images/q11.jpg",
    audioQuestion: "/audio/q11/q11.mp3",
    alternatives: [
      {
        text: "Está en promoción, vale un dólar.",
translation: "It's on sale, it's one dollar.",
        audio: "/audio/q11/q11_1.mp3",
        correct: true
      },
      {
        text: "No sé el precio, déjame ver.",
translation: "I don't know the price, let me check.",
        audio: "/audio/q11/q11_2.mp3",
        correct: true
      },
      {
        text: "Creo que cuesta menos de dos euros.",
translation: "I think it costs less than two euros.",
        audio: "/audio/q11/q11_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 12,
    text: "¿Dónde están los productos sin azúcar?",
translation: "Where are the sugar-free products?",
    image: "/images/q12.jpg",
    audioQuestion: "/audio/q12/q12.mp3",
    alternatives: [
      {
        text: "En el pasillo tres, al fondo.",
translation: "In aisle three, at the back.",
        audio: "/audio/q12/q12_1.mp3",
        correct: true
      },
      {
        text: "No tenemos de esos.",
translation: "We don't have those.",
        audio: "/audio/q12/q12_2.mp3",
        correct: true
      },
      {
        text: "A veces los cambian de lugar.",
translation: "Sometimes they move them.",
        audio: "/audio/q12/q12_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 13,
    text: "¿Tienes pan integral?",
translation: "Do you have whole wheat bread?",
    image: "/images/q13.jpg",
    audioQuestion: "/audio/q13/q13.mp3",
    alternatives: [
      {
        text: "Sí, recién llegó.",
translation: "Yes, it just arrived.",
        audio: "/audio/q13/q13_1.mp3",
        correct: true
      },
      {
        text: "Hoy no nos llegó.",
translation: "It didn't arrive today.",
        audio: "/audio/q13/q13_2.mp3",
        correct: true
      },
      {
        text: "No estoy segura, tendría que ver.",
translation: "I'm not sure, I'd have to check.",
        audio: "/audio/q13/q13_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 14,
    text: "¿Cuánto vale el kilo de tomates?",
translation: "How much is a kilo of tomatoes?",
    image: "/images/q14.jpg",
    audioQuestion: "/audio/q14/q14.mp3",
    alternatives: [
      {
        text: "Vale 2 dólares y medio.",
translation: "It costs two dollars fifty.",
        audio: "/audio/q14/q14_1.mp3",
        correct: true
      },
      {
        text: "No vendemos toamtes hoy",
translation: "We’re not selling tomatoes today.",
        audio: "/audio/q14/q14_2.mp3",
        correct: true
      },
      {
        text: "Depende del tipo de tomate.",
translation: "It depends on the type of tomato.",
        audio: "/audio/q14/q14_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 15,
    text: "¿Puedo pagar con tarjeta?",
translation: "Can I pay by card?",
    image: "/images/q15.jpg",
    audioQuestion: "/audio/q15/q15.mp3",
    alternatives: [
      {
        text: "Por supuesto, aceptamos todas.",
translation: "Of course, we accept all of them.",
        audio: "/audio/q15/q15_1.mp3",
        correct: true
      },
      {
        text: "No, solo efectivo.",
translation: "No, cash only.",
        audio: "/audio/q15/q15_2.mp3",
        correct: true
      },
      {
        text: "Depende del monto.",
translation: "It depends on the amount.",
        audio: "/audio/q15/q15_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 16,
    text: "¿Me puedes dar una bolsa, por favor?",
translation: "Can you give me a bag, please?",
    image: "/images/q16.jpg",
    audioQuestion: "/audio/q16/q16.mp3",
    alternatives: [
      {
        text: "¿Quieres una pequeña o grande?",
translation: "Would you like a small one or a large one?",
        audio: "/audio/q16/q16_1.mp3",
        correct: true
      },
      {
        text: "No damos bolsas gratis.",
translation: "We don't give out free bags.",
        audio: "/audio/q16/q16_2.mp3",
        correct: true
      },
      {
        text: "Puedes tomar una si ves alguna.",
translation: "You can take one if you see any.",
        audio: "/audio/q16/q16_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 17,
    text: "¿Está en oferta este producto?",
translation: "Is this product on sale?",
    image: "/images/q17.jpg",
    audioQuestion: "/audio/q17/q17.mp3",
    alternatives: [
      {
        text: "Sí, tiene 20% de descuento.",
translation: "Yes, it has a 20% discount.",
        audio: "/audio/q17/q17_1.mp3",
        correct: true
      },
      {
        text: "No, precio normal.",
translation: "No, regular price.",
        audio: "/audio/q17/q17_2.mp3",
        correct: true
      },
      {
        text: "Estuvo en oferta la semana pasada.",
translation: "It was on sale last week.",
        audio: "/audio/q17/q17_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 18,
    text: "¿Tienes cambio para este billete?",
translation: "Do you have change for this bill?",
    image: "/images/q18.jpg",
    audioQuestion: "/audio/q18/q18.mp3",
    alternatives: [
      {
        text: "Claro, tengo monedas y billetes.",
translation: "Sure, I have coins and bills.",
        audio: "/audio/q18/q18_1.mp3",
        correct: true
      },
      {
        text: "Solo billetes grandes, lo siento.",
translation: "Only large bills, sorry.",
        audio: "/audio/q18/q18_2.mp3",
        correct: true
      },
      {
        text: "Depende de lo que compres.",
translation: "It depends on what you buy.",
        audio: "/audio/q18/q18_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 19,
    text: "¿Cuántas unidades vienen en el paquete?",
translation: "How many units are in the package?",
    image: "/images/q19.jpg",
    audioQuestion: "/audio/q19/q19.mp3",
    alternatives: [
      {
        text: "Este trae doce piezas",
translation: "This one has twelve pieces.",
        audio: "/audio/q19/q19_1.mp3",
        correct: true
      },
      {
        text: "No tengo idea. Revisemos.",
translation: "I have no idea. Let's check.",
        audio: "/audio/q19/q19_2.mp3",
        correct: true
      },
      {
        text: "Depende del tamaño del producto.",
translation: "It depends on the size of the product.",
        audio: "/audio/q19/q19_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 20,
    text: "¿A qué hora cierra la tienda?",
translation: "What time does the store close?",
    image: "/images/q20.jpg",
    audioQuestion: "/audio/q20/q20.mp3",
    alternatives: [
      {
        text: "Cerramos a las 8 en punto.",
translation: "We close at 8 o’clock.",
        audio: "/audio/q20/q20_1.mp3",
        correct: true
      },
      {
        text: "Cerramos temprano  por feriado.",
translation: "We close early due to the holiday.",
        audio: "/audio/q20/q20_2.mp3",
        correct: true
      },
      {
        text: "Casi siempre a la misma hora.",
translation: "Almost always at the same time.",
        audio: "/audio/q20/q20_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 21,
    text: "¿Tiene mesa para dos personas?",
translation: "Do you have a table for two?",
    image: "/images/q21.jpg",
    audioQuestion: "/audio/q21/q21.mp3",
    alternatives: [
      {
        text: "Sí, por aquí, por favor.",
translation: "Yes, right this way, please.",
        audio: "/audio/q21/q21_1.mp3",
        correct: true
      },
      {
        text: "Lo siento, estamos completos.",
translation: "I'm sorry, we're fully booked.",
        audio: "/audio/q21/q21_2.mp3",
        correct: true
      },
      {
        text: "Tal vez si espera unos minutos.",
translation: "Maybe if you wait a few minutes.",
        audio: "/audio/q21/q21_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 22,
    text: "¿Me puedes traer la carta, por favor?",
translation: "May I have the menu, please?",
    image: "/images/q22.jpg",
    audioQuestion: "/audio/q22/q22.mp3",
    alternatives: [
      {
        text: "Claro, en un momento se la llevo.",
translation: "Sure, I’ll bring it to you in a moment.",
        audio: "/audio/q22/q22_1.mp3",
        correct: true
      },
      {
        text: "No usamos la carta aquí.",
translation: "We don't use a physical menu here.",
        audio: "/audio/q22/q22_2.mp3",
        correct: true
      },
      {
        text: "Está en la pared, si quieres verla.",
translation: "It's on the wall, if you'd like to look at it.",
        audio: "/audio/q22/q22_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 23,
    text: "¿Cuál es la especialidad de la casa?",
translation: "What's the specialty of the house?",
    image: "/images/q23.jpg",
    audioQuestion: "/audio/q23/q23.mp3",
    alternatives: [
      {
        text: "Hoy es humitas.",
translation: "Today's special is humitas.",
        audio: "/audio/q23/q23_1.mp3",
        correct: true
      },
      {
        text: "No trabajamos con platos especiales.",
translation: "We don't offer any special dishes.",
        audio: "/audio/q23/q23_2.mp3",
        correct: true
      },
      {
        text: "A veces cambiamos la especialidad.",
translation: "Sometimes we change the specialty.",
        audio: "/audio/q23/q23_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 24,
    text: "¿Puedo pedir sin sal?",
translation: "Can I order without salt?",
    image: "/images/q24.jpg",
    audioQuestion: "/audio/q24/q24.mp3",
    alternatives: [
      {
        text: "Claro, lo prepararamos a su gusto.",
translation: "Of course, we'll prepare it to your liking.",
        audio: "/audio/q24/q24_1.mp3",
        correct: true
      },
      {
        text: "No hacemos cambios en la receta.",
translation: "We don't make changes to the recipe.",
        audio: "/audio/q24/q24_2.mp3",
        correct: true
      },
      {
        text: "Tendríamos que consultarlo en la cocina.",
translation: "We would need to check with the kitchen.",
        audio: "/audio/q24/q24_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 25,
    text: "¿Tienen opciones vegetarianas?",
translation: "Do you have vegetarian options?",
    image: "/images/q25.jpg",
    audioQuestion: "/audio/q25/q25.mp3",
    alternatives: [
      {
        text: "Claro, hay ensaladas, sopas y más.",
translation: "Sure, we have salads, soups, and more.",
        audio: "/audio/q25/q25_1.mp3",
        correct: true
      },
      {
        text: "No, solo platos con carne.",
translation: "No, only meat dishes.",
        audio: "/audio/q25/q25_2.mp3",
        correct: true
      },
      {
        text: "Podemos adaptar algo al menú.",
translation: "We can adapt something from the menu.",
        audio: "/audio/q25/q25_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 26,
    text: "¿Puedes traerme la cuenta, por favor?",
translation: "Can you bring me the bill, please?",
    image: "/images/q26.jpg",
    audioQuestion: "/audio/q26/q26.mp3",
    alternatives: [
      {
        text: "Por supuesto, aquí la tienes.",
translation: "Of course, here you are.",
        audio: "/audio/q26/q26_1.mp3",
        correct: true
      },
      {
        text: "Aún no está lista.",
translation: "It's not ready yet.",
        audio: "/audio/q26/q26_2.mp3",
        correct: true
      },
      {
        text: "La están preparando.",
translation: "It's being prepared.",
        audio: "/audio/q26/q26_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 27,
    text: "¿Está incluido el servicio en la cuenta?",
translation: "Is the service charge included in the bill?",
    image: "/images/q27.jpg",
    audioQuestion: "/audio/q27/q27.mp3",
    alternatives: [
      {
        text: "Sí, ya viene incluido.",
translation: "Yes, it's already included.",
        audio: "/audio/q27/q27_1.mp3",
        correct: true
      },
      {
        text: "No, debes dejar propina aparte.",
translation: "No, you should leave the tip separately.",
        audio: "/audio/q27/q27_2.mp3",
        correct: true
      },
      {
        text: "Puedes chequear en la parte de atrás.",
translation: "You can check at the bottom.",
        audio: "/audio/q27/q27_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 28,
    text: "¿Puedo cambiar la guarnición?",
translation: "Can I change the side dish?",
    image: "/images/q28.jpg",
    audioQuestion: "/audio/q28/q28.mp3",
    alternatives: [
      {
        text: "Claro, puedes elegir otra.",
translation: "Sure, you can choose another one.",
        audio: "/audio/q28/q28_1.mp3",
        correct: true
      },
      {
        text: "Solo viene como está en el menú.",
translation: "It only comes as it is on the menu.",
        audio: "/audio/q28/q28_2.mp3",
        correct: true
      },
      {
        text: "No hacemos modificaciones.",
translation: "We don't make modifications.",
        audio: "/audio/q28/q28_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 29,
    text: "¿Está bien cocida la carne?",
translation: "Is the meat well cooked?",
    image: "/images/q29.jpg",
    audioQuestion: "/audio/q29/q29.mp3",
    alternatives: [
      {
        text: "Sí, está al punto como pediste.",
translation: "Yes, it's cooked to the point you requested.",
        audio: "/audio/q29/q29_1.mp3",
        correct: true
      },
      {
        text: "Puedes probarla y decirme.",
translation: "You can try it and let me know.",
        audio: "/audio/q29/q29_2.mp3",
        correct: true
      },
      {
        text: "Si no te gusta, podemos revisarla.",
translation: "If you don’t like it, we can check it.",
        audio: "/audio/q29/q29_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 30,
    text: "¿Dónde está la parada de autobús más cercana?",
translation: "Where is the nearest bus stop?",
    image: "/images/q30.jpg",
    audioQuestion: "/audio/q30/q30.mp3",
    alternatives: [
      {
        text: "Está justo en esa esquina.",
translation: "It’s right on that corner.",
        audio: "/audio/q30/q30_1.mp3",
        correct: true
      },
      {
        text: "Esta zona no tiene transporte público.",
translation: "This area has no public transportation.",
        audio: "/audio/q30/q30_2.mp3",
        correct: true
      },
      {
        text: "Creo que está por allá, pero no estoy segura.",
translation: "I think it’s over there, but I’m not sure.",
        audio: "/audio/q30/q30_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 31,
    text: "¿Este bus va al centro?",
translation: "Does this bus go to the city center?",
    image: "/images/q31.jpg",
    audioQuestion: "/audio/q31/q31.mp3",
    alternatives: [
      {
        text: "Sí, va directo.",
translation: "Yes, it goes directly.",
        audio: "/audio/q31/q31_1.mp3",
        correct: true
      },
      {
        text: "No, va en la dirección contraria.",
translation: "No, it’s going the opposite direction.",
        audio: "/audio/q31/q31_2.mp3",
        correct: true
      },
      {
        text: "No estoy segura, mejor pregunta al conductor.",
translation: "I’m not sure, it’s better to ask the driver.",
        audio: "/audio/q31/q31_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 32,
    text: "¿Cómo llego a la estación de tren?",
translation: "How do I get to the train station?",
    image: "/images/q32.jpg",
    audioQuestion: "/audio/q32/q32.mp3",
    alternatives: [
      {
        text: "Siga derecho y gire a la izquierda.",
translation: "Go straight and turn left.",
        audio: "/audio/q32/q32_1.mp3",
        correct: true
      },
      {
        text: "No sé dónde queda.",
translation: "I don’t know where it is.",
        audio: "/audio/q32/q32_2.mp3",
        correct: true
      },
      {
        text: "Esa estación está cerrada.",
translation: "The station is closed.",
        audio: "/audio/q32/q32_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 33,
    text: "¿Cuánto cuesta el boleto del metro?",
translation: "How much is the subway ticket?",
    image: "/images/q33.jpg",
    audioQuestion: "/audio/q33/q33.mp3",
    alternatives: [
      {
        text: "Cuesta un dólar y medio.",
translation: "It costs 1 dollar and 50 cents.",
        audio: "/audio/q33/q33_1.mp3",
        correct: true
      },
      {
        text: "No sé, nunca lo uso.",
translation: "I don’t know, I never use it.",
        audio: "/audio/q33/q33_2.mp3",
        correct: true
      },
      {
        text: "Varía según el destino.",
translation: "It varies depending on the destination.",
        audio: "/audio/q33/q33_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 34,
    text: "¿Puedo pagar con tarjeta?",
translation: "Can I pay by card?",
    image: "/images/q34.jpg",
    audioQuestion: "/audio/q34/q34.mp3",
    alternatives: [
      {
        text: "Sí, aceptamos tarjetas.",
translation: "Yes, we accept cards.",
        audio: "/audio/q34/q34_1.mp3",
        correct: true
      },
      {
        text: "No tenemos sistema para tarjeta.",
translation: "We don't have a card system.",
        audio: "/audio/q34/q34_2.mp3",
        correct: true
      },
      {
        text: "Algunos buses aceptan.",
translation: "Some buses accept cards.",
        audio: "/audio/q34/q34_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 35,
    text: "¿Hay taxis disponibles por aquí?",
translation: "Are there any taxis available around here?",
    image: "/images/q35.jpg",
    audioQuestion: "/audio/q35/q35.mp3",
    alternatives: [
      {
        text: "Sí, en la esquina hay una parada.",
translation: "Yes, there’s a taxi stand on the corner.",
        audio: "/audio/q35/q35_1.mp3",
        correct: true
      },
      {
        text: "No, no suelen pasar taxis por aquí.",
translation: "No, taxis don’t usually come around here.",
        audio: "/audio/q35/q35_2.mp3",
        correct: true
      },
      {
        text: "A veces pasan, pero no es seguro.",
translation: "Sometimes they pass by, but it’s not certain.",
        audio: "/audio/q35/q35_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 36,
    text: "¿Qué línea debo tomar para ir al aeropuerto?",
translation: "Which line should I take to get to the airport?",
    image: "/images/q36.jpg",
    audioQuestion: "/audio/q36/q36.mp3",
    alternatives: [
      {
        text: "La línea azul va directo.",
translation: "The blue line goes directly.",
        audio: "/audio/q36/q36_1.mp3",
        correct: true
      },
      {
        text: "Ninguna línea llega al aeropuerto.",
translation: "No line goes to the airport.",
        audio: "/audio/q36/q36_2.mp3",
        correct: true
      },
      {
        text: "Depende del terminal al que vayas.",
translation: "It depends on the terminal you’re going to.",
        audio: "/audio/q36/q36_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 37,
    text: "¿Cuánto tarda este tren?",
translation: "How long does this train take?",
    image: "/images/q37.jpg",
    audioQuestion: "/audio/q37/q37.mp3",
    alternatives: [
      {
        text: "Toma 1 hora y media.",
translation: "It takes an hour and a half.",
        audio: "/audio/q37/q37_1.mp3",
        correct: true
      },
      {
        text: "No sale hoy.",
translation: "It doesn’t leave today.",
        audio: "/audio/q37/q37_2.mp3",
        correct: true
      },
      {
        text: "Depende del horario.",
translation: "It depends on the schedule.",
        audio: "/audio/q37/q37_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 38,
    text: "¿Dónde compro los boletos?",
translation: "Where can I buy the tickets?",
    image: "/images/q38.jpg",
    audioQuestion: "/audio/q38/q38.mp3",
    alternatives: [
      {
        text: "En la máquina.",
translation: "At the automatic machine.",
        audio: "/audio/q38/q38_1.mp3",
        correct: true
      },
      {
        text: "Esta estación no vende.",
translation: "This station doesn’t sell tickets.",
        audio: "/audio/q38/q38_2.mp3",
        correct: true
      },
      {
        text: "Puedes intentarlo por internet.",
translation: "You can try online.",
        audio: "/audio/q38/q38_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 39,
    text: "¿Es seguro caminar por aquí de noche?",
translation: "Is it safe to walk around here at night?",
    image: "/images/q39.jpg",
    audioQuestion: "/audio/q39/q39.mp3",
    alternatives: [
      {
        text: "Sí, es una zona tranquila.",
translation: "Yes, it’s a quiet area.",
        audio: "/audio/q39/q39_1.mp3",
        correct: true
      },
      {
        text: "Han ocurrido robos ultimamente.",
translation: "There have been robberies recently.",
        audio: "/audio/q39/q39_2.mp3",
        correct: true
      },
      {
        text: "Si vas acompañado es mas seguro.",
translation: "It’s safer if you’re with someone.",
        audio: "/audio/q39/q39_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 40,
    text: "¿Hace buen tiempo hoy?",
translation: "Is the weather good today?",
    image: "/images/q40.jpg",
    audioQuestion: "/audio/q40/q40.mp3",
    alternatives: [
      {
        text: "El clima está perfecto para salir.",
translation: "The weather is perfect for going out.",
        audio: "/audio/q40/q40_1.mp3",
        correct: true
      },
      {
        text: "Hace mucho frío hoy.",
translation: "It’s very cold today.",
        audio: "/audio/q40/q40_2.mp3",
        correct: true
      },
      {
        text: "El clima es cambiante; tal vez llueva después.",
translation: "The weather is unpredictable; it might rain later.",
        audio: "/audio/q40/q40_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 41,
    text: "¿Cómo es aquí en invierno?",
translation: "What’s it like here in winter?",
    image: "/images/q41.jpg",
    audioQuestion: "/audio/q41/q41.mp3",
    alternatives: [
      {
        text: "Gneralmente hace frío y nieva en algunas zonas.",
translation: "It’s usually cold and it snows in some areas.",
        audio: "/audio/q41/q41_1.mp3",
        correct: true
      },
      {
        text: "El invierno es muy cálido aquí.",
translation: "Winter is very warm here.",
        audio: "/audio/q41/q41_2.mp3",
        correct: true
      },
      {
        text: "En algunas áreas hace más frío que en otras.",
translation: "In some areas, it’s colder than in others.",
        audio: "/audio/q41/q41_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 42,
    text: "¿Hay probabilidad de lluvia mañana?",
translation: "Is there a chance of rain tomorrow?",
    image: "/images/q42.jpg",
    audioQuestion: "/audio/q42/q42.mp3",
    alternatives: [
      {
        text: "Según el pronóstico, va llover por la tarde.",
translation: "According to the forecast, it will rain in the afternoon.",
        audio: "/audio/q42/q42_1.mp3",
        correct: true
      },
      {
        text: "No, estará despejado todo el día.",
translation: "No, it will be clear all day.",
        audio: "/audio/q42/q42_2.mp3",
        correct: true
      },
      {
        text: "No estoy segura, pero podría llover de vez en cuando.",
translation: "I’m not sure, but it might rain occasionally.",
        audio: "/audio/q42/q42_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 43,
    text: "¿Hace mucho calor hoy?",
translation: "Is it very hot today?",
    image: "/images/q43.jpg",
    audioQuestion: "/audio/q43/q43.mp3",
    alternatives: [
      {
        text: "Si, está muy caluroso, más de 30 grados.",
translation: "Yes, it’s very hot, over 30 degrees.",
        audio: "/audio/q43/q43_1.mp3",
        correct: true
      },
      {
        text: "No, está bastante fresco, no hace calor.",
translation: "No, it’s quite cool, it’s not hot.",
        audio: "/audio/q43/q43_2.mp3",
        correct: true
      },
      {
        text: "Es algo cálido, pero no tanto.",
translation: "It’s a bit warm, but not too much.",
        audio: "/audio/q43/q43_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 44,
    text: "¿En qué estación del año estamos ahora?",
translation: "What season are we in now?",
    image: "/images/q44.jpg",
    audioQuestion: "/audio/q44/q44.mp3",
    alternatives: [
      {
        text: "Estamos en primavera, las flores están comenzando a crecer.",
translation: "We’re in spring, the flowers are starting to bloom.",
        audio: "/audio/q44/q44_1.mp3",
        correct: true
      },
      {
        text: "No puede ser primavera, ¿o si? Hace demasiado frío.",
translation: "It can’t be spring, can it? It’s way too cold.",
        audio: "/audio/q44/q44_2.mp3",
        correct: true
      },
      {
        text: "No estoy seguro, pero es una temporada intermedia.",
translation: "I’m not sure, but it feels like an in-between season.",
        audio: "/audio/q44/q44_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 45,
    text: "¿Va a hacer frío este fin de semana?",
translation: "Is it going to be cold this weekend?",
    image: "/images/q45.jpg",
    audioQuestion: "/audio/q45/q45.mp3",
    alternatives: [
      {
        text: "Frío bajo cero.",
translation: "Below freezing temperatures.",
        audio: "/audio/q45/q45_1.mp3",
        correct: true
      },
      {
        text: "Estará templado, perfecto para salir.",
translation: "It will be mild, perfect for going out.",
        audio: "/audio/q45/q45_2.mp3",
        correct: true
      },
      {
        text: "Tal vez de noche.",
translation: "Maybe at night.",
        audio: "/audio/q45/q45_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 46,
    text: "¿Está lloviendo mucho últimamente?",
translation: "Has it been raining a lot lately?",
    image: "/images/q46.jpg",
    audioQuestion: "/audio/q46/q46.mp3",
    alternatives: [
      {
        text: "Sí, lluvia casi diaria.",
translation: "Yes, almost daily rain.",
        audio: "/audio/q46/q46_1.mp3",
        correct: true
      },
      {
        text: "Solo ha estado nublado, creo.",
translation: "It's only been cloudy, I think.",
        audio: "/audio/q46/q46_2.mp3",
        correct: true
      },
      {
        text: "Han habido lluvias leves.",
translation: "There have been light rains.",
        audio: "/audio/q46/q46_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 47,
    text: "¿El clima está cambiando mucho en los últimos días?",
translation: "Is the weather changing a lot in the past few days?",
    image: "/images/q47.jpg",
    audioQuestion: "/audio/q47/q47.mp3",
    alternatives: [
      {
        text: "Sí, inestable.",
translation: "Yes, it's been unstable.",
        audio: "/audio/q47/q47_1.mp3",
        correct: true
      },
      {
        text: "No, nada. Ha estado así desde el sábado.",
translation: "No, nothing. It's been like this since Saturday.",
        audio: "/audio/q47/q47_2.mp3",
        correct: true
      },
      {
        text: "Cambia de vez en cuando.",
translation: "We have changes from time to time.",
        audio: "/audio/q47/q47_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 48,
    text: "¿Algo te duele?",
translation: "Does anything hurt?",
    image: "/images/q48.jpg",
    audioQuestion: "/audio/q48/q48.mp3",
    alternatives: [
      {
        text: "Sí, me duele la cabeza.",
translation: "Yes, I have a headache.",
        audio: "/audio/q48/q48_1.mp3",
        correct: true
      },
      {
        text: "No, no me duele nada.",
translation: "No, nothing hurts.",
        audio: "/audio/q48/q48_2.mp3",
        correct: true
      },
      {
        text: "No, solo me siento un poco cansado.",
translation: "No, I just feel a little tired.",
        audio: "/audio/q48/q48_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 49,
    text: "¿Tienes fiebre?",
translation: "Do you have a fever?",
    image: "/images/q49.jpg",
    audioQuestion: "/audio/q49/q49.mp3",
    alternatives: [
      {
        text: "Sí, desde anoche.",
translation: "Yes, since last night.",
        audio: "/audio/q49/q49_1.mp3",
        correct: true
      },
      {
        text: "No, solo tengo escalofríos.",
translation: "No, I just have chills.",
        audio: "/audio/q49/q49_2.mp3",
        correct: true
      },
      {
        text: "No estoy seguro, pero me siento raro.",
translation: "I’m not sure, but I feel strange.",
        audio: "/audio/q49/q49_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 50,
    text: "¿Desde cuándo tienes los síntomas?",
translation: "Since when have you had the symptoms?",
    image: "/images/q50.jpg",
    audioQuestion: "/audio/q50/q50.mp3",
    alternatives: [
      {
        text: "Desde hace tres días.",
translation: "For three days.",
        audio: "/audio/q50/q50_1.mp3",
        correct: true
      },
      {
        text: "No tengo síntomas.",
translation: "I don’t have any symptoms.",
        audio: "/audio/q50/q50_2.mp3",
        correct: true
      },
      {
        text: "No estoy seguro, los noté hace poco.",
translation: "I’m not sure, I noticed them recently.",
        audio: "/audio/q50/q50_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 51,
    text: "¿Tienes alguna alergia a medicamentos?",
translation: "Do you have any medication allergies?",
    image: "/images/q51.jpg",
    audioQuestion: "/audio/q51/q51.mp3",
    alternatives: [
      {
        text: "Sí, soy alérgico a algunos antibióticos.",
translation: "Yes, I’m allergic to some antibiotics.",
        audio: "/audio/q51/q51_1.mp3",
        correct: true
      },
      {
        text: "No, ninguno que yo sepa.",
translation: "No, none that I know of.",
        audio: "/audio/q51/q51_2.mp3",
        correct: true
      },
      {
        text: "Nunca he hecho pruebas.",
translation: "I’ve never been tested.",
        audio: "/audio/q51/q51_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 52,
    text: "¿Quieres algo para el dolor?",
translation: "Would you like something for the pain?",
    image: "/images/q52.jpg",
    audioQuestion: "/audio/q52/q52.mp3",
    alternatives: [
      {
        text: "Sí, ¿qué me recomiendas?",
translation: "Yes, what do you recommend?",
        audio: "/audio/q52/q52_1.mp3",
        correct: true
      },
      {
        text: "No, prefiero esperar.",
translation: "No, I’d rather wait.",
        audio: "/audio/q52/q52_2.mp3",
        correct: true
      },
      {
        text: "Tal vez más tarde si sigue el dolor.",
translation: "Maybe later if the pain continues.",
        audio: "/audio/q52/q52_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 53,
    text: "¿Has tomado algún medicamento hoy?",
translation: "Have you taken any medication today?",
    image: "/images/q53.jpg",
    audioQuestion: "/audio/q53/q53.mp3",
    alternatives: [
      {
        text: "Sí, me dieron algo en urgencias.",
translation: "Yes, they gave me something in the emergency room.",
        audio: "/audio/q53/q53_1.mp3",
        correct: true
      },
      {
        text: "No, todavía no.",
translation: "No, not yet.",
        audio: "/audio/q53/q53_2.mp3",
        correct: true
      },
      {
        text: "Creo que tomé algo, pero no estoy seguro.",
translation: "I think I took something, but I’m not sure.",
        audio: "/audio/q53/q53_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 54,
    text: "¿Quieres que te midamos la presión?",
translation: "Would you like us to check your blood pressure?",
    image: "/images/q54.jpg",
    audioQuestion: "/audio/q54/q54.mp3",
    alternatives: [
      {
        text: "Sí, hace tiempo que no me la miden.",
translation: "Yes, it’s been a while since they last checked it.",
        audio: "/audio/q54/q54_1.mp3",
        correct: true
      },
      {
        text: "No, no es necesario.",
translation: "No, it’s not necessary.",
        audio: "/audio/q54/q54_2.mp3",
        correct: true
      },
      {
        text: "No sé si hace falta.",
translation: "I don’t know if it’s necessary.",
        audio: "/audio/q54/q54_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 55,
    text: "¿Te recetaron esto?",
translation: "Did they prescribe this to you?",
    image: "/images/q55.jpg",
    audioQuestion: "/audio/q55/q55.mp3",
    alternatives: [
      {
        text: "Tengo una receta, pero no sé si es lo mismo.",
translation: "I have a prescription, but I don’t know if it’s the same.",
        audio: "/audio/q55/q55_1.mp3",
        correct: true
      },
      {
        text: "No, solo pregunto por curiosidad.",
translation: "No, I’m just asking out of curiosity.",
        audio: "/audio/q55/q55_2.mp3",
        correct: true
      },
      {
        text: "Me dieron el nombre, pero no tengo la receta.",
translation: "They gave me the name, but I don’t have a prescription.",
        audio: "/audio/q55/q55_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 56,
    text: "¿Tienes la tarjeta de seguro?",
translation: "Do you have your insurance card?",
    image: "/images/q56.jpg",
    audioQuestion: "/audio/q56/q56.mp3",
    alternatives: [
      {
        text: "Sí, aquí está.",
translation: "Yes, here it is.",
        audio: "/audio/q56/q56_1.mp3",
        correct: true
      },
      {
        text: "No, la olvidé.",
translation: "No, I forgot it.",
        audio: "/audio/q56/q56_2.mp3",
        correct: true
      },
      {
        text: "Déjame revisar si la tengo.",
translation: "Let me check if I have it.",
        audio: "/audio/q56/q56_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 57,
    text: "¿Quieres que te preparemos el antibiótico?",
translation: "Would you like us to prepare the antibiotic for you?",
    image: "/images/q57.jpg",
    audioQuestion: "/audio/q57/q57.mp3",
    alternatives: [
      {
        text: "Sí, me dijeron que lo pidiera aquí.",
translation: "Yes, they told me to get it here.",
        audio: "/audio/q57/q57_1.mp3",
        correct: true
      },
      {
        text: "No, ya lo tengo.",
translation: "No, I already have it.",
        audio: "/audio/q57/q57_2.mp3",
        correct: true
      },
      {
        text: "Estoy esperando confirmación del médico.",
translation: "I’m waiting for the doctor’s confirmation.",
        audio: "/audio/q57/q57_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 58,
    text: "¿A que te dedicas?",
translation: "What do you do for a living?",
    image: "/images/q58.jpg",
    audioQuestion: "/audio/q58/q58.mp3",
    alternatives: [
      {
        text: "Soy taxista.",
translation: "I’m a taxi driver.",
        audio: "/audio/q58/q58_1.mp3",
        correct: true
      },
      {
        text: "No tengo trabajo en este momento.",
translation: "I don’t have a job at the moment.",
        audio: "/audio/q58/q58_2.mp3",
        correct: true
      },
      {
        text: "Hago algunos trabajos independientes.",
translation: "I do some freelance work.",
        audio: "/audio/q58/q58_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 59,
    text: "¿Te gusta tu trabajo?",
translation: "Do you like your job?",
    image: "/images/q59.jpg",
    audioQuestion: "/audio/q59/q59.mp3",
    alternatives: [
      {
        text: "Sí, me encanta lo que hago.",
translation: "Yes, I love what I do.",
        audio: "/audio/q59/q59_1.mp3",
        correct: true
      },
      {
        text: "No, solo lo hago por necesidad.",
translation: "No, I only do it out of necessity.",
        audio: "/audio/q59/q59_2.mp3",
        correct: true
      },
      {
        text: "No es mi trabajo ideal, pero está bien.",
translation: "It’s not my ideal job, but it’s okay.",
        audio: "/audio/q59/q59_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 60,
    text: "¿Cuántas horas trabajas al día?",
translation: "How many hours do you work a day?",
    image: "/images/q60.jpg",
    audioQuestion: "/audio/q60/q60.mp3",
    alternatives: [
      {
        text: "Trabajo 8 horas diarias.",
translation: "I work 8 hours a day.",
        audio: "/audio/q60/q60_1.mp3",
        correct: true
      },
      {
        text: "No tengo horario fijo.",
translation: "I don’t have a fixed schedule.",
        audio: "/audio/q60/q60_2.mp3",
        correct: true
      },
      {
        text: "Varía según la semana.",
translation: "It varies depending on the week.",
        audio: "/audio/q60/q60_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 61,
    text: "¿Tienes experiencia en este rubro?",
translation: "Do you have experience in this field?",
    image: "/images/q61.jpg",
    audioQuestion: "/audio/q61/q61.mp3",
    alternatives: [
      {
        text: "Sí, llevo 5 años trabajando en esto.",
translation: "Yes, I’ve been working in this for 5 years.",
        audio: "/audio/q61/q61_1.mp3",
        correct: true
      },
      {
        text: "No, nunca he trabajado en esto.",
translation: "No, I’ve never worked in this.",
        audio: "/audio/q61/q61_2.mp3",
        correct: true
      },
      {
        text: "Un poco, pero no mucha.",
translation: "A little, but not much.",
        audio: "/audio/q61/q61_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 62,
    text: "¿Estás buscando un trabajo?",
translation: "Are you looking for a job?",
    image: "/images/q62.jpg",
    audioQuestion: "/audio/q62/q62.mp3",
    alternatives: [
      {
        text: "Sí, ya envié varios currículums.",
translation: "Yes, I’ve already sent several resumes.",
        audio: "/audio/q62/q62_1.mp3",
        correct: true
      },
      {
        text: "No, ya tengo trabajo.",
translation: "No, I already have a job.",
        audio: "/audio/q62/q62_2.mp3",
        correct: true
      },
      {
        text: "Solo si aparece algo mejor.",
translation: "Only if something better comes up.",
        audio: "/audio/q62/q62_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 63,
    text: "¿Qué días trabajas?",
translation: "What days do you work?",
    image: "/images/q63.jpg",
    audioQuestion: "/audio/q63/q63.mp3",
    alternatives: [
      {
        text: "De lunes a viernes.",
translation: "From Monday to Friday.",
        audio: "/audio/q63/q63_1.mp3",
        correct: true
      },
      {
        text: "No estoy trabajando ahora.",
translation: "I’m not working right now.",
        audio: "/audio/q63/q63_2.mp3",
        correct: true
      },
      {
        text: "Trabajo cuando me llaman.",
translation: "I work when they call me.",
        audio: "/audio/q63/q63_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 64,
    text: "¿Has tenido entrevistas de trabajo recientemente?",
translation: "Have you had any job interviews recently?",
    image: "/images/q64.jpg",
    audioQuestion: "/audio/q64/q64.mp3",
    alternatives: [
      {
        text: "Sí, la semana pasada tuve una.",
translation: "Yes, I had one last week.",
        audio: "/audio/q64/q64_1.mp3",
        correct: true
      },
      {
        text: "No, no me han llamado.",
translation: "No, I haven’t been contacted.",
        audio: "/audio/q64/q64_2.mp3",
        correct: true
      },
      {
        text: "Hace tiempo tuve una.",
translation: "I had one a while ago.",
        audio: "/audio/q64/q64_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 65,
    text: "¿Como es tu rutina diaria de trabajo?",
translation: "What do you do in your daily work routine?",
    image: "/images/q65.jpg",
    audioQuestion: "/audio/q65/q65.mp3",
    alternatives: [
      {
        text: "Recojo personas y las llevo a donde necesitan ir.",
translation: "I pick up people and take them where they need to go.",
        audio: "/audio/q65/q65_1.mp3",
        correct: true
      },
      {
        text: "Depende del día. Algunos días son más ocupados que otros.",
translation: "It depends on the day. Some days are busier than others.",
        audio: "/audio/q65/q65_2.mp3",
        correct: true
      },
      {
        text: "A veces ayudo con las maletas o doy indicaciones si me las piden.",
translation: "Sometimes I help with bags or give directions if they ask.",
        audio: "/audio/q65/q65_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 66,
    text: "¿Tienes contrato permanente o temporal?",
translation: "Do you have a permanent or temporary contract?",
    image: "/images/q66.jpg",
    audioQuestion: "/audio/q66/q66.mp3",
    alternatives: [
      {
        text: "Tengo contrato fijo.",
translation: "I have a permanent contract.",
        audio: "/audio/q66/q66_1.mp3",
        correct: true
      },
      {
        text: "Estoy trabajando informalmente.",
translation: "I’m working informally.",
        audio: "/audio/q66/q66_2.mp3",
        correct: true
      },
      {
        text: "Estoy por firmar contrato.",
translation: "I’m about to sign a contract.",
        audio: "/audio/q66/q66_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 67,
    text: "¿Te gustaría cambiar de trabajo?",
translation: "Would you like to change jobs?",
    image: "/images/q67.jpg",
    audioQuestion: "/audio/q67/q67.mp3",
    alternatives: [
      {
        text: "Sí, me gustaría algo nuevo.",
translation: "Yes, I would like something new.",
        audio: "/audio/q67/q67_1.mp3",
        correct: true
      },
      {
        text: "No, estoy muy cómodo donde estoy.",
translation: "No, I'm very comfortable where I am.",
        audio: "/audio/q67/q67_2.mp3",
        correct: true
      },
      {
        text: "Lo estoy pensando.",
translation: "I'm thinking about it.",
        audio: "/audio/q67/q67_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 68,
    text: "¿Dónde vives?",
translation: "Where do you live?",
    image: "/images/q68.jpg",
    audioQuestion: "/audio/q68/q68.mp3",
    alternatives: [
      {
        text: "Vivo en un apartamento en el centro.",
translation: "I live in an apartment in the city center.",
        audio: "/audio/q68/q68_1.mp3",
        correct: true
      },
      {
        text: "Vivo en una habitación pequeña.",
translation: "I live in a small room.",
        audio: "/audio/q68/q68_2.mp3",
        correct: true
      },
      {
        text: "Vivo cerca de mi trabajo.",
translation: "I live near my work.",
        audio: "/audio/q68/q68_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 69,
    text: "¿Con quién vives?",
translation: "Who do you live with?",
    image: "/images/q69.jpg",
    audioQuestion: "/audio/q69/q69.mp3",
    alternatives: [
      {
        text: "Vivo solo en un apartamento.",
translation: "I live in an apartment alone.",
        audio: "/audio/q69/q69_1.mp3",
        correct: true
      },
      {
        text: "Vivo con amigos, pero se está volviendo difícil.",
translation: "I live with friends, but it’s getting difficult.",
        audio: "/audio/q69/q69_2.mp3",
        correct: true
      },
      {
        text: "Vivo con mis papás y hermanos.",
translation: "I live with my parents and siblings.",
        audio: "/audio/q69/q69_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 70,
    text: "¿Cuántas habitaciones tiene tu casa?",
translation: "How many rooms does your house have?",
    image: "/images/q70.jpg",
    audioQuestion: "/audio/q70/q70.mp3",
    alternatives: [
      {
        text: "Mi casa tiene 3 habitaciones.",
translation: "My house has 3 rooms.",
        audio: "/audio/q70/q70_1.mp3",
        correct: true
      },
      {
        text: "Vivo en un estudio, no tengo habitaciones separadas.",
translation: "I live in a studio, I don’t have separate rooms.",
        audio: "/audio/q70/q70_2.mp3",
        correct: true
      },
      {
        text: "Tiene una habitación grande y una más pequeña.",
translation: "It has one large room and a smaller one.",
        audio: "/audio/q70/q70_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 71,
    text: "¿Cómo es tu habitación?",
translation: "What is your room like?",
    image: "/images/q71.jpg",
    audioQuestion: "/audio/q71/q71.mp3",
    alternatives: [
      {
        text: "Mi habitación es grande, con una cama de doble y un escritorio.",
translation: "My room is big, with a double bed and a desk.",
        audio: "/audio/q71/q71_1.mp3",
        correct: true
      },
      {
        text: "Mi habitación es muy pequeña y desordenada.",
translation: "My room is very small and messy.",
        audio: "/audio/q71/q71_2.mp3",
        correct: true
      },
      {
        text: "Mi habitación tiene solo lo necesario.",
translation: "My room has only the essentials.",
        audio: "/audio/q71/q71_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 72,
    text: "¿Qué miembros de tu familia viven contigo?",
translation: "What family members live with you?",
    image: "/images/q72.jpg",
    audioQuestion: "/audio/q72/q72.mp3",
    alternatives: [
      {
        text: "Vivo con mis padres y mi hermana.",
translation: "I live with my parents and my sister.",
        audio: "/audio/q72/q72_1.mp3",
        correct: true
      },
      {
        text: "Vivo solo, no tengo familia cerca.",
translation: "I live alone, I don’t have family nearby.",
        audio: "/audio/q72/q72_2.mp3",
        correct: true
      },
      {
        text: "No vivo con nadie de mi familia.",
translation: "I don’t live with any of my family.",
        audio: "/audio/q72/q72_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 73,
    text: "¿Tienes jardín en tu casa?",
translation: "Do you have a garden at home?",
    image: "/images/q73.jpg",
    audioQuestion: "/audio/q73/q73.mp3",
    alternatives: [
      {
        text: "Sí, tengo un jardín grande con muchas flores.",
translation: "Yes, I have a big garden with lots of flowers.",
        audio: "/audio/q73/q73_1.mp3",
        correct: true
      },
      {
        text: "Vivo en un apartamento sin jardín.",
translation: "I live in an apartment with no garden.",
        audio: "/audio/q73/q73_2.mp3",
        correct: true
      },
      {
        text: "No tengo espacio para un jardín.",
translation: "I don’t have space for a garden.",
        audio: "/audio/q73/q73_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 74,
    text: "¿Cuántos baños tiene tu casa?",
translation: "How many bathrooms does your house have?",
    image: "/images/q74.jpg",
    audioQuestion: "/audio/q74/q74.mp3",
    alternatives: [
      {
        text: "Mi casa tiene 2 baños.",
translation: "My house has 2 bathrooms.",
        audio: "/audio/q74/q74_1.mp3",
        correct: true
      },
      {
        text: "Hay un solo baño, pero es suficiente.",
translation: "There’s only one bathroom, but it’s enough.",
        audio: "/audio/q74/q74_2.mp3",
        correct: true
      },
      {
        text: "Solo tenemos un baño, pero es cómodo.",
translation: "We only have one bathroom, but it’s comfortable.",
        audio: "/audio/q74/q74_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 75,
    text: "¿Cómo es tu relación con tu familia?",
translation: "What is your relationship with your family like?",
    image: "/images/q75.jpg",
    audioQuestion: "/audio/q75/q75.mp3",
    alternatives: [
      {
        text: "Mi relación con mis padres es muy cercana.",
translation: "My relationship with my parents is very close.",
        audio: "/audio/q75/q75_1.mp3",
        correct: true
      },
      {
        text: "No hablo mucho con mi familia.",
translation: "I don’t talk much with my family.",
        audio: "/audio/q75/q75_2.mp3",
        correct: true
      },
      {
        text: "Tengo una relación normal con mi familia.",
translation: "I have a normal relationship with my family.",
        audio: "/audio/q75/q75_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 76,
    text: "¿Qué haces en tu tiempo libre?",
translation: "What do you do in your free time?",
    image: "/images/q76.jpg",
    audioQuestion: "/audio/q76/q76.mp3",
    alternatives: [
      {
        text: "Salgo a caminar por el parque.",
translation: "I go for a walk in the park.",
        audio: "/audio/q76/q76_1.mp3",
        correct: true
      },
      {
        text: "No hago mucho, solo descanso.",
translation: "I don’t do much, I just rest.",
        audio: "/audio/q76/q76_2.mp3",
        correct: true
      },
      {
        text: "A veces salgo con amigos.",
translation: "Sometimes I go out with friends.",
        audio: "/audio/q76/q76_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 77,
    text: "¿Tienes algún pasatiempo?",
translation: "Do you have any hobbies?",
    image: "/images/q77.jpg",
    audioQuestion: "/audio/q77/q77.mp3",
    alternatives: [
      {
        text: "Sí, toco la guitarra.",
translation: "Yes, I play the guitar.",
        audio: "/audio/q77/q77_1.mp3",
        correct: true
      },
      {
        text: "No tengo ningún pasatiempo.",
translation: "I don’t have any hobbies.",
        audio: "/audio/q77/q77_2.mp3",
        correct: true
      },
      {
        text: "Estoy buscando uno.",
translation: "I’m looking for one.",
        audio: "/audio/q77/q77_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 78,
    text: "¿Te gusta salir los fines de semana?",
translation: "Do you like going out on weekends?",
    image: "/images/q78.jpg",
    audioQuestion: "/audio/q78/q78.mp3",
    alternatives: [
      {
        text: "Sí, siempre voy a algún lugar.",
translation: "Yes, I always go somewhere.",
        audio: "/audio/q78/q78_1.mp3",
        correct: true
      },
      {
        text: "No, prefiero quedarme en casa.",
translation: "No, I prefer to stay at home.",
        audio: "/audio/q78/q78_2.mp3",
        correct: true
      },
      {
        text: "Solo salgo si me invitan.",
translation: "I only go out if someone invites me.",
        audio: "/audio/q78/q78_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 79,
    text: "¿Te gustaría ir a tomar un café?",
translation: "Would you like to go for a coffee?",
    image: "/images/q79.jpg",
    audioQuestion: "/audio/q79/q79.mp3",
    alternatives: [
      {
        text: "Claro, me encantaría.",
translation: "Sure, I’d love to.",
        audio: "/audio/q79/q79_1.mp3",
        correct: true
      },
      {
        text: "Hoy no puedo. ¡Discúlpame!",
translation: "I can’t today. Sorry!",
        audio: "/audio/q79/q79_2.mp3",
        correct: true
      },
      {
        text: "Déjame pensarlo.",
translation: "Let me think about it.",
        audio: "/audio/q79/q79_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 80,
    text: "¿Practicas algún deporte?",
translation: "Do you practice any sport?",
    image: "/images/q80.jpg",
    audioQuestion: "/audio/q80/q80.mp3",
    alternatives: [
      {
        text: "Sí, juego tenis.",
translation: "Yes, I play tennis.",
        audio: "/audio/q80/q80_1.mp3",
        correct: true
      },
      {
        text: "No practico ninguno.",
translation: "I don't practice any.",
        audio: "/audio/q80/q80_2.mp3",
        correct: true
      },
      {
        text: "Hago ejercicio a veces.",
translation: "I exercise sometimes.",
        audio: "/audio/q80/q80_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 81,
    text: "¿Te gusta ir al cine?",
translation: "Do you like going to the cinema?",
    image: "/images/q81.jpg",
    audioQuestion: "/audio/q81/q81.mp3",
    alternatives: [
      {
        text: "Sí, disfruto mucho de los estrenos.",
translation: "Yes, I really enjoy movie premieres.",
        audio: "/audio/q81/q81_1.mp3",
        correct: true
      },
      {
        text: "No me gusta ir al cine.",
translation: "I don't like going to the cinema.",
        audio: "/audio/q81/q81_2.mp3",
        correct: true
      },
      {
        text: "Solo voy si la peli me interesa.",
translation: "I only go if the movie interests me.",
        audio: "/audio/q81/q81_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 82,
    text: "¿Te gusta leer?",
translation: "Do you like reading?",
    image: "/images/q82.jpg",
    audioQuestion: "/audio/q82/q82.mp3",
    alternatives: [
      {
        text: "Sí, sobretodo libros de historia.",
translation: "Yes, especially history books.",
        audio: "/audio/q82/q82_1.mp3",
        correct: true
      },
      {
        text: "No tengo el hábito de leer.",
translation: "I don’t have the habit of reading.",
        audio: "/audio/q82/q82_2.mp3",
        correct: true
      },
      {
        text: "A veces empiezo un libro, pero no lo termino.",
translation: "Sometimes I start a book but don’t finish it.",
        audio: "/audio/q82/q82_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 83,
    text: "¿Te gustaría ir a caminar este sábado?",
translation: "Would you like to go for a walk this Saturday?",
    image: "/images/q83.jpg",
    audioQuestion: "/audio/q83/q83.mp3",
    alternatives: [
      {
        text: "Sí, buena idea.",
translation: "Yes, good idea.",
        audio: "/audio/q83/q83_1.mp3",
        correct: true
      },
      {
        text: "No puedo ese día.",
translation: "I can't that day.",
        audio: "/audio/q83/q83_2.mp3",
        correct: true
      },
      {
        text: "Tal vez, si no llueve.",
translation: "Maybe, if it doesn’t rain.",
        audio: "/audio/q83/q83_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 84,
    text: "¿Sales con tus amigos?",
translation: "Do you go out with your friends?",
    image: "/images/q84.jpg",
    audioQuestion: "/audio/q84/q84.mp3",
    alternatives: [
      {
        text: "Sí, salimos cuando todos podemos.",
translation: "Yes, we go out whenever we all can.",
        audio: "/audio/q84/q84_1.mp3",
        correct: true
      },
      {
        text: "No, casi nunca.",
translation: "No, hardly ever.",
        audio: "/audio/q84/q84_2.mp3",
        correct: true
      },
      {
        text: "A veces, no siempre.",
translation: "Sometimes, but not always.",
        audio: "/audio/q84/q84_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 85,
    text: "¿Qué planes tienes para el fin de semana?",
translation: "What plans do you have for the weekend?",
    image: "/images/q85.jpg",
    audioQuestion: "/audio/q85/q85.mp3",
    alternatives: [
      {
        text: "Planeo salir al campo.",
translation: "I plan to go to the countryside.",
        audio: "/audio/q85/q85_1.mp3",
        correct: true
      },
      {
        text: "No pienso hacer nada.",
translation: "I don’t plan to do anything.",
        audio: "/audio/q85/q85_2.mp3",
        correct: true
      },
      {
        text: "Estoy viendo qué hacer.",
translation: "I’m figuring out what to do.",
        audio: "/audio/q85/q85_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 86,
    text: "¿Qué opinas de la comida italiana?",
translation: "What do you think of Italian food?",
    image: "/images/q86.jpg",
    audioQuestion: "/audio/q86/q86.mp3",
    alternatives: [
      {
        text: "Me encanta, es una de mis favoritas.",
translation: "I love it, it's one of my favorites.",
        audio: "/audio/q86/q86_1.mp3",
        correct: true
      },
      {
        text: "No soy fan de la comida italiana.",
translation: "I'm not a fan of Italian food.",
        audio: "/audio/q86/q86_2.mp3",
        correct: true
      },
      {
        text: "Me gusta, pero depende del plato.",
translation: "I like it, but it depends on the dish.",
        audio: "/audio/q86/q86_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 87,
    text: "¿Te gusta ir al gimnasio?",
translation: "Do you like going to the gym?",
    image: "/images/q87.jpg",
    audioQuestion: "/audio/q87/q87.mp3",
    alternatives: [
      {
        text: "Me encanta, me ayuda a desconectar.",
translation: "I love it, it helps me to disconnect.",
        audio: "/audio/q87/q87_1.mp3",
        correct: true
      },
      {
        text: "Prefiero hacer ejercicio en casa.",
translation: "I prefer to do exercise at home.",
        audio: "/audio/q87/q87_2.mp3",
        correct: true
      },
      {
        text: "No me entusiasma mucho, pero lo intento.",
translation: "I’m not very enthusiastic about it, but I try.",
        audio: "/audio/q87/q87_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 88,
    text: "¿Cómo te sientes hoy?",
translation: "How do you feel today?",
    image: "/images/q88.jpg",
    audioQuestion: "/audio/q88/q88.mp3",
    alternatives: [
      {
        text: "Me siento bien, gracias.",
translation: "I feel great, thank you.",
        audio: "/audio/q88/q88_1.mp3",
        correct: true
      },
      {
        text: "No me siento con mucha energía.",
translation: "I don't have much energy.",
        audio: "/audio/q88/q88_2.mp3",
        correct: true
      },
      {
        text: "Un poco estresado, pero todo bien.",
translation: "A bit stressed, but everything's fine.",
        audio: "/audio/q88/q88_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 89,
    text: "¿Te gustaría ir a la playa este fin de semana?",
translation: "Would you like to go to the beach this weekend?",
    image: "/images/q89.jpg",
    audioQuestion: "/audio/q89/q89.mp3",
    alternatives: [
      {
        text: "Sí, me encantaría, hace buen clima.",
translation: "Yes, I’d love to, the weather is nice.",
        audio: "/audio/q89/q89_1.mp3",
        correct: true
      },
      {
        text: "No puedo este fin de semana.",
translation: "I can't this weekend.",
        audio: "/audio/q89/q89_2.mp3",
        correct: true
      },
      {
        text: "Tal vez otro día.",
translation: "Maybe another day.",
        audio: "/audio/q89/q89_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 90,
    text: "¿Te gustan los libros de misterio?",
translation: "Do you like reading mystery books?",
    image: "/images/q90.jpg",
    audioQuestion: "/audio/q90/q90.mp3",
    alternatives: [
      {
        text: "Son mis favoritos. Siempre busco nuevos.",
translation: "They’re my favorite. I’m always looking for new ones.",
        audio: "/audio/q90/q90_1.mp3",
        correct: true
      },
      {
        text: "No me gustan nada.",
translation: "I don't like them at all.",
        audio: "/audio/q90/q90_2.mp3",
        correct: true
      },
      {
        text: "A veces sí, si la historia es buena.",
translation: "Sometimes I do, if the story is good.",
        audio: "/audio/q90/q90_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 91,
    text: "¿Te gustaría ir al cine esta noche?",
translation: "Would you like to go to the movies tonight?",
    image: "/images/q91.jpg",
    audioQuestion: "/audio/q91/q91.mp3",
    alternatives: [
      {
        text: "Sí, me encantaría, ¿qué película vamos a ver?",
translation: "Yes, I'd love to, what movie are we going to watch?",
        audio: "/audio/q91/q91_1.mp3",
        correct: true
      },
      {
        text: "Hoy no tengo ganas de salir",
translation: "I don't feel like going out today.",
        audio: "/audio/q91/q91_2.mp3",
        correct: true
      },
      {
        text: "Lo pensaré, no estoy seguro.",
translation: "I'll think about it, I'm not sure.",
        audio: "/audio/q91/q91_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 92,
    text: "¿Cómo te sientes con respecto al trabajo?",
translation: "How do you feel about work?",
    image: "/images/q92.jpg",
    audioQuestion: "/audio/q92/q92.mp3",
    alternatives: [
      {
        text: "Me siento bien, me gusta lo que hago.",
translation: "I feel good, I like what I do.",
        audio: "/audio/q92/q92_1.mp3",
        correct: true
      },
      {
        text: "No estoy contento con mi trabajo.",
translation: "I'm not happy with my job.",
        audio: "/audio/q92/q92_2.mp3",
        correct: true
      },
      {
        text: "Está bien, aunque a veces me cuesta.",
translation: "It's fine, although sometimes it’s hard for me.",
        audio: "/audio/q92/q92_3.mp3",
        correct: true
      }
    ]
  },
  {
    id: 93,
    text: "¿Te gustaría ir a trotar juntos mañana?",
translation: "Would you like to go jogging together tomorrow?",
    image: "/images/q93.jpg",
    audioQuestion: "/audio/q93/q93.mp3",
    alternatives: [
      {
        text: "Sí, tengo muchas ganas de ir a trotar.",
translation: "Yes, I really feel like going for a jog.",
        audio: "/audio/q93/q93_1.mp3",
        correct: true
      },
      {
        text: "No puedo mañana, lo siento.",
translation: "I can’t tomorrow, sorry.",
        audio: "/audio/q93/q93_2.mp3",
        correct: true
      },
      {
        text: "Déjame ver si tengo tiempo.",
translation: "Let me see if I have time.",
        audio: "/audio/q93/q93_3.mp3",
        correct: true
      }
    ]
  }
];
export default questions;
