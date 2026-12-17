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
    { tipo: 'escena', titulo: '¿Qué hay para pedir?', img: 'cafe', alt: 'Repisas de madera oscura con bebidas, comida y un bonsái, entre faroles y plantas',
      puntos: [{ p: 'coffee', x: 21.8, y: 43.5, r: 19 }, { p: 'tea', x: 43, y: 44, r: 19 }, { p: 'water', x: 61, y: 42.5, r: 17 }, { p: 'milk', x: 78.2, y: 41, r: 19 }, { p: 'cookie', x: 39.4, y: 76.7, r: 19 }],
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
    { tipo: 'mision', titulo: 'En el café de Emma', img: 'barista', alt: 'Emma, la barista, detrás de la barra de noche; por la ventana se ve un jardín con luna y bonsái', personaje: { n: 'Emma', e: '🍵', voz: 0 }, vozYo: 1,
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

window.GUIA_IMG={"barista": "img/en/barista.jpg", "cafe": "img/en/cafe.jpg"};
window.GUIA_AUDIO={"coffee": {"0": "654cfb9b5210.mp3", "1": "46f0dda55c98.mp3", "2": "eb464d876dac.mp3"}, "tea": {"0": "c864abc266d7.mp3", "1": "9f1cf8479fc9.mp3", "2": "0713585a3226.mp3"}, "water": {"0": "219b252ed949.mp3", "1": "8717f34ab9fd.mp3", "2": "5f61204b2aee.mp3"}, "milk": {"0": "51006bca3ffd.mp3", "1": "1ae6253f5178.mp3", "2": "c87e4236fdce.mp3"}, "cookie": {"0": "be18b7a9f32f.mp3", "1": "b83dd365ddad.mp3", "2": "56efa2fbce6c.mp3"}, "i'd like a coffee, please.": {"0": "d7fee2712b30.mp3", "1": "4afbe750be3e.mp3", "2": "96f991906f2e.mp3"}, "how much is it?": {"0": "df6e3811d781.mp3", "1": "c167dbf2b6a2.mp3", "2": "0a02ff2e219b.mp3"}, "thank you!": {"0": "cbb2030cc02c.mp3", "1": "44f195c265c9.mp3", "2": "33e52b65e794.mp3"}, "i'd like a tea, please.": {"0": "a05a1aab67fd.mp3", "1": "3abe13b4b254.mp3", "2": "d705caec9e22.mp3"}, "i'd like a water, please.": {"0": "f2ccffcaec4f.mp3", "1": "3e1c71a49609.mp3", "2": "2c2d4362ed99.mp3"}, "i'd like a cookie, please.": {"0": "fcde44c1e5ef.mp3", "1": "ce73993cf740.mp3", "2": "cacf97fb1a34.mp3"}, "with milk, please.": {"0": "f7126494ad70.mp3", "1": "45404c8bd1e5.mp3", "2": "5a5eb787549a.mp3"}, "sheep": {"0": "50d4bd9451d9.mp3", "1": "842930255d79.mp3", "2": "0248ddb1192b.mp3"}, "ship": {"0": "b8ff4c0c4608.mp3", "1": "679366a58735.mp3", "2": "a79a5e545fe5.mp3"}, "leap": {"0": "43986c43a844.mp3", "1": "6d61f6c0605f.mp3", "2": "688ad9358e3d.mp3"}, "lip": {"0": "1b46aa6bd865.mp3", "1": "78b4ca71d59d.mp3", "2": "4a3d7822f986.mp3"}, "seat": {"0": "321bc799af1d.mp3", "1": "796a632d0ede.mp3", "2": "a6f4b1f68a96.mp3"}, "sit": {"0": "a8d9cd0cde60.mp3", "1": "5d6d150c17a2.mp3", "2": "579a6561df42.mp3"}, "a tea, please.": {"0": "5d5c3b1508a9.mp3"}, "a coffee with milk, please.": {"0": "145acd127b3e.mp3"}, "i'd like a coffee and a cookie.": {"0": "efcc077ce189.mp3"}, "hi! what can i get you?": {"0": "ea6da53a1ffd.mp3"}, "would you like milk?": {"0": "9aaefb8788af.mp3"}, "yes, please.": {"1": "83d60364d469.mp3"}, "anything else?": {"0": "1f2a5e659a52.mp3"}, "a cookie, please.": {"1": "23d7f5604901.mp3"}, "sure! that's five dollars.": {"0": "8113d68b0e75.mp3"}, "here you go. enjoy!": {"0": "1d59ecac04a4.mp3"}, "a water, please.": {"1": "ff01c9630157.mp3"}, "sure! that's four dollars.": {"0": "be74ecbd2984.mp3"}, "here you go. have a nice day!": {"0": "68d5debb72cf.mp3"}, "no, thank you. how much is it?": {"1": "bafbe0a5ba15.mp3"}, "it's three dollars.": {"0": "8fc96ffbb83c.mp3"}, "thank you! have a great day!": {"0": "fd31c681ad17.mp3"}, "no, thank you.": {"1": "d55b61f138d9.mp3"}, "with": {"0": "2b2d039c9fa4.mp3"}, "and": {"0": "1453608bc82a.mp3"}, "yes": {"0": "94cfd7073853.mp3"}, "no": {"0": "5352dcd8c0e5.mp3"}};
