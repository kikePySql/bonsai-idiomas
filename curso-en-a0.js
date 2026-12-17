window.GUIA = {
  codigo: 'en', titulo: 'Inglés desde cero', voz: { lang: 'en-US', rate: 0.9, lento: 0.6 },
  frases: ['You got it!', 'Nice and easy!', 'Great job!', 'Keep going!', 'Perfect!'],
  ruta: ['Tu primer café', 'Presentarte', '¿Cómo? ¿Qué es esto?', 'Tu número: edad y teléfono', 'Tus datos y un formulario', 'Calles, metro y letreros', 'De compras', 'La hora y el plan', 'La invitación', 'Tu gente', 'Cómo te sientes y qué te gusta', 'Tu día'],
  modulos: [], simulacro: []
};

GUIA.modulos.push({
  id: 'm01', num: '1', titulo: 'Tu primer café', corto: 'Tu primer café', grupo: 'Misiones', mision: true, cuaderno: false,
  sub: 'Al terminar vas a pedir algo, decir si lo quieres con leche, preguntar cuánto cuesta y dar las gracias.',
  etiquetas: [['Misión 1', 'alto'], ['8 cosas nuevas']],
  ratos: [
    { id: 'oir', n: 'Oír', min: 5, pasos: [0, 1, 2], cierre: 'Ya reconoces cinco cosas del mostrador y tres frases que sirven en cualquier café.' },
    { id: 'practicar', n: 'Practicar', min: 5, pasos: [3, 4, 5], cierre: 'Armaste y escribiste pedidos completos. Eso es lo que más cuesta.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [6, 7], cierre: 'Pediste, pagaste y diste las gracias en inglés. Misión cumplida.' }],
  palabras: [
    { id: 'coffee', t: 'coffee', es: 'café', img: '☕' },
    { id: 'tea', t: 'tea', es: 'té', img: '🍵' },
    { id: 'water', t: 'water', es: 'agua', img: '💧' },
    { id: 'milk', t: 'milk', es: 'leche', img: '🥛' },
    { id: 'cookie', t: 'cookie', es: 'galleta', img: '🍪' },
    { id: 'idlike', t: 'I’d like a coffee, please.', es: 'Quisiera un café, por favor.', img: '🙋' },
    { id: 'howmuch', t: 'How much is it?', es: '¿Cuánto cuesta?', img: '💵' },
    { id: 'thanks', t: 'Thank you!', es: '¡Gracias!', img: '😊' }
  ],
  conocidas: ['a', 'with', 'and', 'yes', 'no'],   // se presentan en el paso 3
  bloques: [
    '<h2>Mira el mostrador</h2>',
    { tipo: 'escena', titulo: '¿Qué hay para pedir?', img: 'cafe', alt: 'Repisas de madera con bebidas, comida y un taxi de juguete, sobre ladrillo',
      puntos: [{ p: 'coffee', x: 19, y: 36.5, r: 22 }, { p: 'tea', x: 42, y: 37.5, r: 21 }, { p: 'water', x: 63.3, y: 35.5, r: 18.5 }, { p: 'milk', x: 82.8, y: 33, r: 21 }, { p: 'cookie', x: 36.7, y: 76.7, r: 21 }],
      pedidos: [
        { t: 'I’d like a coffee, please.', es: 'Quisiera un café, por favor.', p: 'coffee' }, { t: 'I’d like a tea, please.', es: 'Quisiera un té, por favor.', p: 'tea' },
        { t: 'I’d like a water, please.', es: 'Quisiera un agua, por favor.', p: 'water' }, { t: 'I’d like a cookie, please.', es: 'Quisiera una galleta, por favor.', p: 'cookie' },
        { t: 'With milk, please.', es: 'Con leche, por favor.', p: 'milk' }] },

    '<h2>Tres frases que resuelven</h2>',
    { tipo: 'frases', titulo: 'Pedir, preguntar y agradecer', items: ['idlike', 'howmuch', 'thanks'] },

    `<h2>Descubre el molde</h2>
<p>Oye estas tres. ¿Qué se repite y qué cambia?</p>
<p><span class="say id-grande">I’d like a coffee, please.</span></p>
<p><span class="say id-grande">I’d like a tea, please.</span></p>
<p><span class="say id-grande">I’d like a cookie, please.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">I’d like <b>a + lo que quieres</b>, please.</div>
<p><b>I’d like</b> es «quisiera». Solo cambias la cosa. La <b>a</b> sirve para «un» y para «una».</p>
</details>
<h3>Palabritas útiles</h3>
<p><span class="say">with</span> con · <span class="say">and</span> y · <span class="say">yes</span> sí · <span class="say">no</span> no</p>
<details><summary>Ojo con dos trampas</summary><p><b>I like</b> es «me gusta»; <b>I’d like</b> es «quisiera», con una <b>d</b> suave al final de la I.</p><p>Se pregunta <b>How much is it?</b>, con <b>is</b> antes de <b>it</b>.</p></details>`,

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: '¿Sonrisa o boca floja?', rondas: 6,
      ayuda: '<p><b>Sheep</b>: boca en <b>sonrisa</b>. <b>Ship</b>: boca <b>floja</b>, entre la i y la e. No tienes que memorizarlas.</p>',
      pares: [
        [{ t: 'sheep', es: 'oveja', img: '🐑' }, { t: 'ship', es: 'barco', img: '🚢' }],
        [{ t: 'leap', es: 'saltar', img: '🤸' }, { t: 'lip', es: 'labio', img: '👄' }],
        [{ t: 'seat', es: 'asiento', img: '💺' }, { t: 'sit', es: 'sentarse', img: '🧘' }]] },

    '<h2>Arma el pedido</h2>',
    { tipo: 'arma', titulo: 'Del español al mostrador', items: [
      { es: 'Un té, por favor.', t: 'A tea, please.', fichas: ['A', 'tea', 'please'], extra: ['is'] },
      { es: 'Quisiera un agua, por favor.', t: 'I’d like a water, please.', fichas: ['I’d', 'like', 'a', 'water', 'please'], extra: ['with'] },
      { es: 'Un café con leche, por favor.', t: 'A coffee with milk, please.', fichas: ['A', 'coffee', 'with', 'milk', 'please'], extra: ['a'], pista: 'Casi. <b>A coffee</b> es «un café», pero la leche va <i>dentro</i> del café: no pides «una leche». Por eso <b>with milk</b> va sin <b>a</b>.' },
      { es: '¿Cuánto cuesta?', t: 'How much is it?', fichas: ['How', 'much', 'is', 'it'], extra: ['a'], pista: 'Casi. En la pregunta, <b>is</b> va antes de <b>it</b>.' },
      { es: 'Quisiera un café y una galleta.', t: 'I’d like a coffee and a cookie.', fichas: ['I’d', 'like', 'a', 'coffee', 'and', 'a', 'cookie'], extra: ['with'], alt: ['I’d like a cookie and a coffee.'] }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro frases del mostrador', items: [
      { t: 'Thank you!', es: '¡Gracias!' }, { t: 'A tea, please.', es: 'Un té, por favor.' },
      { t: 'How much is it?', es: '¿Cuánto cuesta?' }, { t: 'I’d like a cookie, please.', es: 'Quisiera una galleta, por favor.' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'A tea, please.', es: 'Un té, por favor.', alt: ['a t please', 'a tee please'] },
      { t: 'How much is it?', es: '¿Cuánto cuesta?' },
      { t: 'I’d like a coffee, please.', es: 'Quisiera un café, por favor.' }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'En el café de Emma', img: 'barista', alt: 'Emma, la barista, en su café de Nueva York; por la ventana se ve la calle con lluvia y un taxi', personaje: { n: 'Emma', e: '☕', voz: 0 }, vozYo: 1,
      meta: 'Pide algo, paga y despídete con amabilidad. Hay <b>tres finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Hi! What can I get you?', es: '¡Hola! ¿Qué te sirvo?', ops: [
          { t: 'I’d like a coffee, please.', es: 'Quisiera un café, por favor.', a: 'leche' },
          { t: 'I’d like a tea, please.', es: 'Quisiera un té, por favor.', a: 'leche' },
          { t: 'Thank you!', es: '¡Gracias!', no: 'Todavía no te ha dado nada. Te preguntó qué quieres: usa <b>I’d like…</b>' }] },
        leche: { t: 'Would you like milk?', es: '¿Quieres leche?', ops: [
          { t: 'Yes, please.', es: 'Sí, por favor.', a: 'algo' }, { t: 'No, thank you.', es: 'No, gracias.', a: 'algo' },
          { t: 'A cookie, please.', es: 'Una galleta, por favor.', no: 'Ella habla de la leche (<b>milk</b>). Contéstale sí o no.' }] },
        algo: { t: 'Anything else?', es: '¿Algo más?', ops: [
          { t: 'A cookie, please.', es: 'Una galleta, por favor.', a: 'pagoG' }, { t: 'A water, please.', es: 'Un agua, por favor.', a: 'pagoA' },
          { t: 'No, thank you. How much is it?', es: 'No, gracias. ¿Cuánto cuesta?', a: 'pago' },
          { t: 'I like, please.', es: 'Me gusta, por favor.', no: '<b>I like</b> es «me gusta». Y falta decir qué cosa quieres.' }] },
        pagoG: { t: 'Sure! That’s five dollars.', es: '¡Claro! Son cinco dólares.', ops: [
          { t: 'Thank you!', es: '(Le pagas) ¡Gracias!', a: 'finG' },
          { t: 'How much is it?', es: '¿Cuánto cuesta?', no: 'Ya te lo dijo: <b>five dollars</b>, cinco dólares.' }] },
        pagoA: { t: 'Sure! That’s four dollars.', es: '¡Claro! Son cuatro dólares.', ops: [
          { t: 'Thank you!', es: '(Le pagas) ¡Gracias!', a: 'finA' },
          { t: 'I’d like, please.', es: 'Quisiera, por favor.', no: 'Esa frase queda coja, y ella ya te dijo el precio: <b>four dollars</b>.' }] },
        pago: { t: 'It’s three dollars.', es: 'Son tres dólares.', ops: [
          { t: 'Thank you!', es: '(Le pagas) ¡Gracias!', a: 'finS' },
          { t: 'Yes, with milk.', es: 'Sí, con leche.', no: 'De la leche ya hablaron. Ahora te dijo el precio: <b>three dollars</b>.' }] },
        finG: { t: 'Here you go. Enjoy!', es: 'Aquí tienes. ¡Que lo disfrutes!', fin: 'dulce', cierre: '🍪 <b>Final dulce.</b> Pediste, te entendieron y saliste con galleta.' },
        finA: { t: 'Here you go. Have a nice day!', es: 'Aquí tienes. ¡Que tengas un buen día!', fin: 'completo', cierre: '💧 <b>Final fresco.</b> Bebida caliente y agua fría: cubriste los dos frentes.' },
        finS: { t: 'Thank you! Have a great day!', es: '¡Gracias a ti! ¡Que te vaya muy bien!', fin: 'directo', cierre: '☕ <b>Final directo.</b> Pediste, pagaste y te fuiste con tu bebida.' }
      } }
  ]
});

GUIA.modulos.push({
  id: 'm02', titulo: 'Presentarte', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 5, pasos: [0, 1, 2], cierre: 'Ya sabes cómo suena una presentación completa.' },
    { id: 'practicar', n: 'Practicar', min: 5, pasos: [3, 4, 5], cierre: 'Ya escribes tu nombre, de dónde eres y qué haces.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [6, 7], cierre: 'Conociste a alguien en inglés, de principio a fin.' }],
  palabras: [
    { id: 'man', t: 'man', es: 'hombre', img: '👨' },
    { id: 'woman', t: 'woman', es: 'mujer', img: '👩' },
    { id: 'friends', t: 'friends', es: 'amigos', img: '🧑‍🤝‍🧑' },
    { id: 'student', t: 'student', es: 'estudiante', img: '🎒' },
    { id: 'whatname', t: 'What’s your name?', es: '¿Cómo te llamas?', img: '❓' },
    { id: 'myname', t: 'My name is Alex.', es: 'Me llamo Alex.', img: '🏷️' },
    { id: 'from', t: 'I’m from Colombia.', es: 'Soy de Colombia.', img: '🌎' },
    { id: 'nice', t: 'Nice to meet you!', es: '¡Mucho gusto!', img: '🤝' }
  ],
  conocidas: ['hello', 'hi', 'bye', 'see you later', 'too', 'Colombian', 'Leo'],   // salen en el paso 3; Leo es el personaje
  bloques: [
    '<h2>Mira quién está</h2>',
    { tipo: 'escena', titulo: 'Una azotea en Nueva York', img: 'fiesta', alt: 'Amigos en una azotea de Nueva York, de noche',
      puntos: [{ p: 'man', x: 32, y: 18, r: 28 }, { p: 'woman', x: 69, y: 18, r: 26, vale: ['student'] }, { p: 'friends', x: 23.5, y: 64, r: 34 }, { p: 'student', x: 79.5, y: 63, r: 28 }],
      pedidos: [{ t: 'A man.', es: 'Un hombre.', p: 'man' }, { t: 'A woman.', es: 'Una mujer.', p: 'woman' }, { t: 'A student.', es: 'Una estudiante.', p: 'student' }, { t: 'My friends.', es: 'Mis amigos.', p: 'friends' }] },

    '<h2>Frases para conocer gente</h2>',
    { tipo: 'frases', titulo: 'Conocer a alguien', items: ['whatname', 'myname', 'from', 'nice'] },

    `<h2>Descubre el molde</h2>
<p>Oye estas tres. ¿Qué se repite?</p>
<p><span class="say id-grande">I’m Alex.</span></p>
<p><span class="say id-grande">I’m from Colombia.</span></p>
<p><span class="say id-grande">I’m a student.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">I’m <b>+ quién eres o de dónde</b></div>
<p><b>I’m</b> es «yo soy». Antes de lo que haces va una <b>a</b>: <b>a student</b>, «estudiante».</p>
</details>
<h3>Para saludar y despedirte</h3>
<p><span class="say">Hello</span> o <span class="say">Hi</span> hola · <span class="say">Bye</span> chao</p>
<p><span class="say">See you later</span> nos vemos</p>
<p><span class="say">Nice to meet you too!</span> igualmente (<b>too</b> es «también»)</p>
<p><span class="say">I’m Colombian.</span> soy colombiano o colombiana</p>`,

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: 'Boca abierta o boca quieta', rondas: 6,
      ayuda: '<p><b>Cap</b>: abre bien la boca; suena entre «a» y «e». <b>Cup</b>: corta y relajada, una «a» apagada con la boca casi quieta. No tienes que memorizarlas.</p>',
      pares: [
        [{ t: 'cap', es: 'gorra', img: '🧢' }, { t: 'cup', es: 'taza', img: '☕' }],
        [{ t: 'bag', es: 'bolso', img: '👜' }, { t: 'bug', es: 'insecto', img: '🐛' }],
        [{ t: 'hat', es: 'sombrero', img: '🎩' }, { t: 'hut', es: 'cabaña', img: '🏚️' }]] },

    '<h2>Arma tu presentación</h2>',
    { tipo: 'arma', titulo: 'Arma tu presentación', items: [
      { es: 'Me llamo Alex.', t: 'My name is Alex.', fichas: ['My', 'name', 'is', 'Alex'], extra: ['your'], pista: 'Casi. <b>My</b> es «mi» y <b>your</b> es «tu».' },
      { es: 'Soy de Colombia.', t: 'I’m from Colombia.', fichas: ['I’m', 'from', 'Colombia'], extra: ['name'] },
      { es: 'Soy estudiante.', t: 'I’m a student.', fichas: ['I’m', 'a', 'student'], extra: ['my'], pista: 'Casi. Antes de lo que haces va una <b>a</b>.' },
      { es: '¿Cómo te llamas?', t: 'What’s your name?', fichas: ['What’s', 'your', 'name'], extra: ['my'], pista: 'Casi. Preguntas por <b>tu</b> nombre: <b>your</b>.' },
      { es: '¡Mucho gusto, Leo!', t: 'Nice to meet you, Leo!', fichas: ['Nice', 'to', 'meet', 'you', 'Leo'], extra: ['your'], pista: 'Casi. Aquí va <b>you</b>, sin erre.', alt: ['Leo, nice to meet you!'] }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'I’m a student.', es: 'Soy estudiante.' }, { t: 'What’s your name?', es: '¿Cómo te llamas?' },
      { t: 'I’m from Colombia.', es: 'Soy de Colombia.' }, { t: 'Nice to meet you!', es: '¡Mucho gusto!' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'What’s your name?', es: '¿Cómo te llamas?' }, { t: 'I’m from Colombia.', es: 'Soy de Colombia.', alt: ['I’m from Columbia'] }, { t: 'Nice to meet you!', es: '¡Mucho gusto!' }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'Una azotea en Nueva York', img: 'leo', alt: 'Leo, en la azotea, con la ciudad de noche al fondo', personaje: { n: 'Leo', e: '🌃', voz: 1 }, vozYo: 0,
      meta: 'En esta historia te llamas <b>Alex</b>. Conoce a Leo. Hay <b>dos finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Hi! I’m Leo. What’s your name?', es: '¡Hola! Soy Leo. ¿Cómo te llamas?', ops: [
          { t: 'Hi, Leo! My name is Alex.', es: '¡Hola, Leo! Me llamo Alex.', a: 'gusto' }, { t: 'Hello! I’m Alex.', es: '¡Hola! Soy Alex.', a: 'gusto' },
          { t: 'I’m from Colombia.', es: 'Soy de Colombia.', no: 'Eso dice de dónde eres. Leo te preguntó tu nombre (<b>your name</b>).' }] },
        gusto: { t: 'Nice to meet you, Alex!', es: '¡Mucho gusto, Alex!', ops: [
          { t: 'Nice to meet you too!', es: '¡Mucho gusto! (igualmente)', a: 'origen' },
          { t: 'Good night!', es: '¡Buenas noches!', no: '<b>Good night</b> es para despedirse, y ustedes apenas se están conociendo.' }] },
        origen: { t: 'Where are you from?', es: '¿De dónde eres?', ops: [
          { t: 'I’m from Colombia.', es: 'Soy de Colombia.', a: 'haces' }, { t: 'I’m Colombian.', es: 'Soy colombiano/a.', a: 'haces' },
          { t: 'I’m a student.', es: 'Soy estudiante.', no: 'Eso es lo que haces. <b>Where… from</b> pregunta de dónde eres.' }] },
        haces: { t: 'Cool! Are you a student?', es: '¡Qué bien! ¿Eres estudiante?', ops: [
          { t: 'Yes, I’m a student.', es: 'Sí, soy estudiante.', a: 'tambien' }, { t: 'No. And you?', es: 'No. ¿Y tú?', a: 'profe' },
          { t: 'Yes, I’m Leo.', es: 'Sí, soy Leo.', no: 'Leo es él. Tú te llamas <b>Alex</b>.' }] },
        tambien: { t: 'Me too! Come and meet my friends.', es: '¡Yo también! Ven y te presento a mis amigos.', ops: [
          { t: 'Yes! Thank you, Leo.', es: '¡Sí! Gracias, Leo.', a: 'finA' }, { t: 'No, thank you. See you later!', es: 'No, gracias. ¡Nos vemos!', a: 'finB' }] },
        profe: { t: 'I’m a teacher. Come and meet my friends.', es: 'Soy profesor. Ven y te presento a mis amigos.', ops: [
          { t: 'Yes! Thank you, Leo.', es: '¡Sí! Gracias, Leo.', a: 'finA' }, { t: 'No, thank you. See you later!', es: 'No, gracias. ¡Nos vemos!', a: 'finB' }] },
        finA: { t: 'Hey, everyone! This is Alex, from Colombia.', es: '¡Oigan todos! Les presento a Alex, de Colombia.', fin: 'amigos', cierre: '🌃 <b>Final con amigos.</b> Llegaste sin conocer a nadie y ya te están presentando.' },
        finB: { t: 'Bye, Alex! See you later!', es: '¡Chao, Alex! ¡Nos vemos!', fin: 'chao', cierre: '👋 <b>Final corto.</b> Te presentaste bien y te despediste con amabilidad.' }
      } }
  ]
});

GUIA.modulos.push({
  id: 'm03', titulo: '¿Cómo? ¿Qué es esto?', mision: true,
  ratos: [
    { id: 'oir', n: 'Oír', min: 5, pasos: [0, 1, 2], cierre: 'Ya tienes las frases que te salvan cuando no entiendes.' },
    { id: 'practicar', n: 'Practicar', min: 5, pasos: [3, 4, 5], cierre: 'Ya puedes preguntar qué es algo y pedir que te lo repitan.' },
    { id: 'hablar', n: 'Hablar', min: 5, pasos: [6, 7], cierre: 'No entendiste a la primera, preguntaste y lo resolviste. Así se aprende.' }],
  palabras: [
    { id: 'phone', t: 'phone', es: 'teléfono', img: '📱' },
    { id: 'bag', t: 'bag', es: 'bolso', img: '👜' },
    { id: 'umbrella', t: 'umbrella', es: 'sombrilla', img: '☂️' },
    { id: 'book', t: 'book', es: 'libro', img: '📕' },
    { id: 'camera', t: 'camera', es: 'cámara', img: '📷' },
    { id: 'whatsthis', t: 'What’s this?', es: '¿Qué es esto?', img: '👉' },
    { id: 'repeat', t: 'Can you repeat that, please?', es: '¿Puedes repetir eso, por favor?', img: '🔁' },
    { id: 'dontund', t: 'I don’t understand.', es: 'No entiendo.', img: '😕' }
  ],
  conocidas: ['sorry', 'excuse me', 'more slowly', 'this', 'it’s', 'an'],   // salen en el paso 3
  bloques: [
    '<h2>Mira la tienda</h2>',
    { tipo: 'escena', titulo: 'Una tienda de cosas usadas', img: 'mesa', alt: 'Dos repisas con objetos usados, en una tienda de Nueva York',
      puntos: [{ p: 'phone', x: 39, y: 33.7, r: 25 }, { p: 'bag', x: 62.6, y: 35.5, r: 28 }, { p: 'umbrella', x: 86.3, y: 28, r: 25 }, { p: 'book', x: 18.2, y: 71.5, r: 25 }, { p: 'camera', x: 82.6, y: 75.5, r: 23 }],
      pedidos: [{ t: 'It’s a phone.', es: 'Es un teléfono.', p: 'phone' }, { t: 'It’s a bag.', es: 'Es un bolso.', p: 'bag' }, { t: 'It’s an umbrella.', es: 'Es una sombrilla.', p: 'umbrella' }, { t: 'It’s a book.', es: 'Es un libro.', p: 'book' }, { t: 'It’s a camera.', es: 'Es una cámara.', p: 'camera' }] },

    '<h2>Frases salvavidas</h2>',
    { tipo: 'frases', titulo: 'Cuando no entiendes', items: ['whatsthis', 'repeat', 'dontund'] },

    `<h2>Descubre el molde</h2>
<p>Oye la pregunta y las respuestas. ¿Qué cambia en la última?</p>
<p><span class="say id-grande">What’s this?</span></p>
<p><span class="say id-grande">It’s a book.</span></p>
<p><span class="say id-grande">It’s an umbrella.</span></p>
<details><summary>Ya lo pensé, muéstrame</summary>
<div class="formula">It’s <b>a</b> / <b>an + cosa</b></div>
<p><b>It’s</b> es «es». La <b>a</b> se vuelve <b>an</b> cuando la palabra empieza con sonido de vocal: <b>an umbrella</b>.</p>
</details>
<h3>Para pedir ayuda con amabilidad</h3>
<p><span class="say">Excuse me</span> disculpa, para llamar a alguien</p>
<p><span class="say">Sorry</span> perdón; en pregunta, <span class="say">Sorry?</span>, es «¿cómo?»</p>
<p><span class="say">More slowly, please.</span> más despacio, por favor</p>`,

    '<h2>Afina el oído</h2>',
    { tipo: 'radar', titulo: 'Labios juntos o dientes al labio', rondas: 6,
      ayuda: '<p><b>Boat</b>: labios juntos. <b>Vote</b>: los dientes de arriba tocan el labio de abajo y vibra. No tienes que memorizarlas.</p>',
      pares: [
        [{ t: 'boat', es: 'bote', img: '🚤' }, { t: 'vote', es: 'voto', img: '🗳️' }],
        [{ t: 'berry', es: 'fruto rojo', img: '🍓' }, { t: 'very', es: 'muy', img: '💯' }],
        [{ t: 'ban', es: 'prohibir', img: '🚫' }, { t: 'van', es: 'camioneta', img: '🚐' }]] },

    '<h2>Arma la frase</h2>',
    { tipo: 'arma', titulo: 'Arma la frase', items: [
      { es: 'Es un libro.', t: 'It’s a book.', fichas: ['It’s', 'a', 'book'], extra: ['an'], pista: 'Casi. <b>Book</b> no empieza con sonido de vocal: lleva <b>a</b>.' },
      { es: 'Es una sombrilla.', t: 'It’s an umbrella.', fichas: ['It’s', 'an', 'umbrella'], extra: ['a'], pista: 'Casi. <b>Umbrella</b> empieza con sonido de vocal: lleva <b>an</b>.' },
      { es: 'Disculpa, ¿qué es esto?', t: 'Excuse me, what’s this?', fichas: ['Excuse', 'me', 'what’s', 'this'], extra: ['you'] },
      { es: 'No entiendo.', t: 'I don’t understand.', fichas: ['I', 'don’t', 'understand'], extra: ['no'], pista: 'Casi. Aquí el «no» se dice <b>don’t</b>.' },
      { es: '¿Puedes repetir eso, por favor?', t: 'Can you repeat that, please?', fichas: ['Can', 'you', 'repeat', 'that', 'please'], extra: ['I'], alt: ['Can you please repeat that?', 'Please can you repeat that?'] }] },

    '<h2>Escribe lo que oyes</h2>',
    { tipo: 'dictado', titulo: 'Cuatro frases', items: [
      { t: 'What’s this?', es: '¿Qué es esto?' }, { t: 'It’s a camera.', es: 'Es una cámara.' },
      { t: 'I don’t understand.', es: 'No entiendo.' }, { t: 'Can you repeat that, please?', es: '¿Puedes repetir eso, por favor?' }] },

    '<h2>Ahora dilo tú</h2>',
    { tipo: 'habla', titulo: 'Tres frases en voz alta', items: [
      { t: 'What’s this?', es: '¿Qué es esto?' }, { t: 'I don’t understand.', es: 'No entiendo.' }, { t: 'Can you repeat that, please?', es: '¿Puedes repetir eso, por favor?' }] },

    '<h2>La misión</h2>',
    { tipo: 'mision', titulo: 'La tienda de Ruth', img: 'tendera', alt: 'Ruth, la dueña de la tienda, detrás del mostrador', personaje: { n: 'Ruth', e: '🕰️', voz: 2 }, vozYo: 1,
      meta: 'Averigua qué son las cosas, aunque Ruth hable de corrido. <b>No tienes que entenderle todo.</b> Hay <b>dos finales</b>.', inicio: 'hola',
      nodos: {
        hola: { t: 'Hello! Can I help you?', es: '¡Hola! ¿Te puedo ayudar?', ops: [
          { t: 'Hello! What’s this?', es: '¡Hola! ¿Qué es esto?', a: 'rapido' }, { t: 'Yes, please. What’s this?', es: 'Sí, por favor. ¿Qué es esto?', a: 'rapido' },
          { t: 'I’m a book.', es: 'Soy un libro.', no: '<b>I’m</b> es «yo soy». Para las cosas se usa <b>It’s</b>.' }] },
        rapido: { t: 'Oh, that’s an umbrella my grandfather brought from Italy a long time ago.', es: 'Ah, esa es una sombrilla que mi abuelo trajo de Italia hace mucho tiempo.', ops: [
          { t: 'Sorry, I don’t understand.', es: 'Disculpa, no entiendo.', a: 'lento' }, { t: 'Sorry? Can you repeat that, please?', es: '¿Cómo? ¿Puedes repetir eso, por favor?', a: 'lento' },
          { t: 'I’m an umbrella.', es: 'Soy una sombrilla.', no: 'Eso dice que la sombrilla eres tú. Si no le entendiste, dile que no entiendes o pídele que repita.' }] },
        lento: { t: 'Of course. It’s an umbrella.', es: 'Claro. Es una sombrilla.', ops: [
          { t: 'An umbrella! Thank you.', es: '¡Una sombrilla! Gracias.', a: 'otra' }, { t: 'More slowly, please.', es: 'Más despacio, por favor.', a: 'mas' }] },
        mas: { t: 'Umbrella. For the rain!', es: 'Sombrilla. ¡Para la lluvia!', ops: [
          { t: 'An umbrella! Thank you.', es: '¡Una sombrilla! Gracias.', a: 'otra' },
          { t: 'It’s a book.', es: 'Es un libro.', no: 'Es para la lluvia (<b>rain</b>): una sombrilla, <b>an umbrella</b>.' }] },
        otra: { t: 'And this is a camera. It still works! Would you like it?', es: 'Y esto es una cámara. ¡Todavía funciona! ¿La quieres?', ops: [
          { t: 'A camera! How much is it?', es: '¡Una cámara! ¿Cuánto cuesta?', a: 'precio' }, { t: 'No, thank you. Bye!', es: 'No, gracias. ¡Chao!', a: 'finB' }] },
        precio: { t: 'It’s twenty dollars.', es: 'Son veinte dólares.', ops: [
          { t: 'Sorry? Can you repeat that, please?', es: '¿Cómo? ¿Puedes repetir eso, por favor?', a: 'precio2' }, { t: 'I’d like this camera, please!', es: '¡Quisiera esta cámara, por favor!', a: 'finA' }] },
        precio2: { t: 'Twenty. Two, zero. Would you like it?', es: 'Veinte. Dos, cero. ¿La quieres?', ops: [
          { t: 'Yes, please! Thank you.', es: '¡Sí, por favor! Gracias.', a: 'finA' }, { t: 'No, thank you. Bye!', es: 'No, gracias. ¡Chao!', a: 'finB' }] },
        finA: { t: 'Here you go. Enjoy your camera!', es: 'Aquí tienes. ¡Disfruta tu cámara!', fin: 'camara', cierre: '📷 <b>Final con foto.</b> Preguntaste hasta entender, y saliste con cámara.' },
        finB: { t: 'No problem. Have a good night!', es: 'No hay problema. ¡Que tengas buena noche!', fin: 'noche', cierre: '🌙 <b>Final tranquilo.</b> No compraste nada, pero aprendiste qué era todo.' }
      } }
  ]
});

window.GUIA_IMG={"barista": "img/en/barista.jpg", "cafe": "img/en/cafe.jpg", "fiesta": "img/en/fiesta.jpg", "leo": "img/en/leo.jpg", "mesa": "img/en/mesa.jpg", "tendera": "img/en/tendera.jpg"};
window.GUIA_AUDIO={"coffee": {"0": "654cfb9b5210.mp3", "1": "46f0dda55c98.mp3", "2": "eb464d876dac.mp3"}, "tea": {"0": "c864abc266d7.mp3", "1": "9f1cf8479fc9.mp3", "2": "0713585a3226.mp3"}, "water": {"0": "219b252ed949.mp3", "1": "8717f34ab9fd.mp3", "2": "5f61204b2aee.mp3"}, "milk": {"0": "51006bca3ffd.mp3", "1": "1ae6253f5178.mp3", "2": "c87e4236fdce.mp3"}, "cookie": {"0": "be18b7a9f32f.mp3", "1": "b83dd365ddad.mp3", "2": "56efa2fbce6c.mp3"}, "i'd like a coffee, please.": {"0": "d7fee2712b30.mp3", "1": "4afbe750be3e.mp3", "2": "96f991906f2e.mp3"}, "how much is it?": {"0": "df6e3811d781.mp3", "1": "c167dbf2b6a2.mp3", "2": "0a02ff2e219b.mp3"}, "thank you!": {"0": "cbb2030cc02c.mp3", "1": "44f195c265c9.mp3", "2": "33e52b65e794.mp3"}, "man": {"0": "5cae270fd7cb.mp3", "1": "d53604b58617.mp3", "2": "ab712f539e54.mp3"}, "woman": {"0": "72584743c4d8.mp3", "1": "16b9ed7dbaf9.mp3", "2": "eaf11fe576e7.mp3"}, "friends": {"0": "55288fd87255.mp3", "1": "28a4cf132e70.mp3", "2": "0a04d12d88b6.mp3"}, "student": {"0": "6908cbce4407.mp3", "1": "6ff0ed8c38e0.mp3", "2": "bb150252df94.mp3"}, "what's your name?": {"0": "719c672062ba.mp3", "1": "5bc2068514bb.mp3", "2": "c811f7a70356.mp3"}, "my name is alex.": {"0": "28774d1b9dd8.mp3", "1": "834fdc838672.mp3", "2": "c4c862ea5788.mp3"}, "i'm from colombia.": {"0": "0eb8cd8db974.mp3", "1": "4128aebbcd87.mp3", "2": "1fd473cdd89d.mp3"}, "nice to meet you!": {"0": "318f8c3061e9.mp3", "1": "a1d2255ab9f2.mp3", "2": "6e0d29e28cc4.mp3"}, "phone": {"0": "4ce533c2ba39.mp3", "1": "d0f3b1996424.mp3", "2": "1e03667ed17b.mp3"}, "bag": {"0": "1ed80bafe612.mp3", "1": "471157f38d05.mp3", "2": "f127e38d310c.mp3"}, "umbrella": {"0": "31870ed87c1c.mp3", "1": "2551e37441b1.mp3", "2": "18ed2a727618.mp3"}, "book": {"0": "a70ffbdedfcb.mp3", "1": "2578baa1bcf3.mp3", "2": "16e44741b157.mp3"}, "camera": {"0": "53b45f4a6330.mp3", "1": "7c8f8860e0f7.mp3", "2": "202c890d4180.mp3"}, "what's this?": {"0": "572ae3940a5f.mp3", "1": "23f4920fcc03.mp3", "2": "9ee07592fdad.mp3"}, "can you repeat that, please?": {"0": "2447a36e7ac4.mp3", "1": "3317ab140134.mp3", "2": "b3f4af2e7b07.mp3"}, "i don't understand.": {"0": "85e2b0235b32.mp3", "1": "f3e14da86055.mp3", "2": "9c9e7eaeb918.mp3"}, "i'd like a tea, please.": {"0": "a05a1aab67fd.mp3", "1": "3abe13b4b254.mp3", "2": "d705caec9e22.mp3"}, "i'd like a water, please.": {"0": "f2ccffcaec4f.mp3", "1": "3e1c71a49609.mp3", "2": "2c2d4362ed99.mp3"}, "i'd like a cookie, please.": {"0": "fcde44c1e5ef.mp3", "1": "ce73993cf740.mp3", "2": "cacf97fb1a34.mp3"}, "with milk, please.": {"0": "f7126494ad70.mp3", "1": "45404c8bd1e5.mp3", "2": "5a5eb787549a.mp3"}, "sheep": {"0": "50d4bd9451d9.mp3", "1": "842930255d79.mp3", "2": "0248ddb1192b.mp3"}, "ship": {"0": "b8ff4c0c4608.mp3", "1": "679366a58735.mp3", "2": "a79a5e545fe5.mp3"}, "leap": {"0": "43986c43a844.mp3", "1": "6d61f6c0605f.mp3", "2": "688ad9358e3d.mp3"}, "lip": {"0": "1b46aa6bd865.mp3", "1": "78b4ca71d59d.mp3", "2": "4a3d7822f986.mp3"}, "seat": {"0": "321bc799af1d.mp3", "1": "796a632d0ede.mp3", "2": "a6f4b1f68a96.mp3"}, "sit": {"0": "a8d9cd0cde60.mp3", "1": "5d6d150c17a2.mp3", "2": "579a6561df42.mp3"}, "a tea, please.": {"0": "5d5c3b1508a9.mp3"}, "a coffee with milk, please.": {"0": "145acd127b3e.mp3"}, "i'd like a coffee and a cookie.": {"0": "efcc077ce189.mp3"}, "hi! what can i get you?": {"0": "ea6da53a1ffd.mp3"}, "would you like milk?": {"0": "9aaefb8788af.mp3"}, "yes, please.": {"1": "83d60364d469.mp3"}, "anything else?": {"0": "1f2a5e659a52.mp3"}, "a cookie, please.": {"1": "23d7f5604901.mp3"}, "sure! that's five dollars.": {"0": "8113d68b0e75.mp3"}, "here you go. enjoy!": {"0": "1d59ecac04a4.mp3"}, "a water, please.": {"1": "ff01c9630157.mp3"}, "sure! that's four dollars.": {"0": "be74ecbd2984.mp3"}, "here you go. have a nice day!": {"0": "68d5debb72cf.mp3"}, "no, thank you. how much is it?": {"1": "bafbe0a5ba15.mp3"}, "it's three dollars.": {"0": "8fc96ffbb83c.mp3"}, "thank you! have a great day!": {"0": "fd31c681ad17.mp3"}, "no, thank you.": {"1": "d55b61f138d9.mp3"}, "with": {"0": "2b2d039c9fa4.mp3"}, "and": {"0": "1453608bc82a.mp3"}, "yes": {"0": "94cfd7073853.mp3"}, "no": {"0": "5352dcd8c0e5.mp3"}, "a man.": {"0": "5ac6e44b700a.mp3", "1": "247f7cb33add.mp3", "2": "c21ac7a9a54f.mp3"}, "a woman.": {"0": "07ac0b9b82a0.mp3", "1": "77e66cbec4d1.mp3", "2": "299e5d5b2194.mp3"}, "a student.": {"0": "cb438a04f277.mp3", "1": "3428cd1070b6.mp3", "2": "f67852f87575.mp3"}, "my friends.": {"0": "a5251716f7ca.mp3", "1": "9d4fb79fc9ed.mp3", "2": "1dea8a4e5b80.mp3"}, "cap": {"0": "ef0aeb57494e.mp3", "1": "ad35b885227e.mp3", "2": "fb3ed9cadae7.mp3"}, "cup": {"0": "d087de78f4b0.mp3", "1": "40f8744d66c9.mp3", "2": "30e3d80007f0.mp3"}, "bug": {"0": "a5b2f97710f0.mp3", "1": "aa3f70c9a8e7.mp3", "2": "8b45ad13e43a.mp3"}, "hat": {"0": "e2d7c0e0ef58.mp3", "1": "20378351f757.mp3", "2": "87a014e28112.mp3"}, "hut": {"0": "066dc1822561.mp3", "1": "90b248e2f023.mp3", "2": "68e045def30e.mp3"}, "i'm a student.": {"0": "1eec6ec3e502.mp3"}, "nice to meet you, leo!": {"0": "59507aec7cd9.mp3"}, "hi! i'm leo. what's your name?": {"1": "fef13d7dd958.mp3"}, "hi, leo! my name is alex.": {"0": "b02240d74d32.mp3"}, "nice to meet you, alex!": {"1": "3377bf7f1d46.mp3"}, "nice to meet you too!": {"0": "90eb60adfefd.mp3"}, "where are you from?": {"1": "81212c311103.mp3"}, "cool! are you a student?": {"1": "0710edbef80e.mp3"}, "yes, i'm a student.": {"0": "cfd32368d93e.mp3"}, "me too! come and meet my friends.": {"1": "e79316f027b7.mp3"}, "yes! thank you, leo.": {"0": "75855b915bc9.mp3"}, "hey, everyone! this is alex, from colombia.": {"1": "00a1a7a0d6fc.mp3"}, "no, thank you. see you later!": {"0": "99cbbec36180.mp3"}, "bye, alex! see you later!": {"1": "5872599daf3a.mp3"}, "no. and you?": {"0": "59b06adedde7.mp3"}, "i'm a teacher. come and meet my friends.": {"1": "a3f237a2eaae.mp3"}, "i'm colombian.": {"0": "de91c2885911.mp3"}, "hello! i'm alex.": {"0": "c3fc3df34589.mp3"}, "hello": {"0": "f40809afa079.mp3"}, "hi": {"0": "92d85cc1b9dd.mp3"}, "bye": {"0": "ccc13432194e.mp3"}, "see you later": {"0": "d76246551004.mp3"}, "it's a phone.": {"0": "fc568a0e4423.mp3", "1": "c3f979db89f8.mp3", "2": "4c05b22c39c9.mp3"}, "it's a bag.": {"0": "34fae05735d2.mp3", "1": "068704d2c436.mp3", "2": "82b5115dd7b9.mp3"}, "it's an umbrella.": {"0": "3e8076c93573.mp3", "1": "67039132df5b.mp3", "2": "2a6c50673e88.mp3"}, "it's a book.": {"0": "4d97e579931d.mp3", "1": "289ed1b1196c.mp3", "2": "56a5bad76838.mp3"}, "it's a camera.": {"0": "5cd913497c00.mp3", "1": "cac24d7eee6b.mp3", "2": "f2dd289b5877.mp3"}, "boat": {"0": "ffb9a2d85a5c.mp3", "1": "40cc319c2dda.mp3", "2": "f1baac0780f4.mp3"}, "vote": {"0": "89cf60097c99.mp3", "1": "18defc358433.mp3", "2": "8726e1d830e8.mp3"}, "berry": {"0": "67dc53e6b3e1.mp3", "1": "dfaaa31db12e.mp3", "2": "9c6781fccbbf.mp3"}, "very": {"0": "eb01e3ec6d92.mp3", "1": "08289bb54b41.mp3", "2": "ae32cdfa0b7f.mp3"}, "ban": {"0": "9596c17e218a.mp3", "1": "d634f972f407.mp3", "2": "a72b8dbe1602.mp3"}, "van": {"0": "b6d4b48ed089.mp3", "1": "bf78585ec538.mp3", "2": "0b937fbcd3fa.mp3"}, "excuse me, what's this?": {"0": "875ebb0505a1.mp3"}, "hello! can i help you?": {"2": "01baa90c5c71.mp3"}, "hello! what's this?": {"1": "45a8ebeca34a.mp3"}, "oh, that's an umbrella my grandfather brought from italy a long time ago.": {"2": "2dc5923369c4.mp3"}, "sorry, i don't understand.": {"1": "35e40b7e7aa8.mp3"}, "of course. it's an umbrella.": {"2": "4ed536139ff7.mp3"}, "an umbrella! thank you.": {"1": "9990775c45bd.mp3"}, "and this is a camera. it still works! would you like it?": {"2": "87262fa166cd.mp3"}, "a camera! how much is it?": {"1": "c3515059709d.mp3"}, "it's twenty dollars.": {"2": "f5a74f5fee89.mp3"}, "sorry? can you repeat that, please?": {"1": "b93e063a702f.mp3"}, "twenty. two, zero. would you like it?": {"2": "b88fd21d9811.mp3"}, "yes, please! thank you.": {"1": "223d9bc8ff50.mp3"}, "here you go. enjoy your camera!": {"2": "851e84c0f323.mp3"}, "no, thank you. bye!": {"1": "7a576260a840.mp3"}, "no problem. have a good night!": {"2": "f371fbc913c5.mp3"}, "i'd like this camera, please!": {"1": "9b526e4cd484.mp3"}, "more slowly, please.": {"0": "7a76a0af973a.mp3", "1": "8de50b84e1d2.mp3"}, "umbrella. for the rain!": {"2": "9383121dcd2f.mp3"}, "yes, please. what's this?": {"1": "da8eea46348f.mp3"}, "excuse me": {"0": "4648ccf630b5.mp3"}, "sorry": {"0": "f67c5d0764fa.mp3"}, "sorry?": {"0": "6d74f1139452.mp3"}};
