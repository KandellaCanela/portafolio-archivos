/* ============================================================
   Contenido del portafolio de Kandella Canela
   Para cambiar textos, fotos o videos, edita solo este archivo.
   ============================================================ */
window.UGC = {
  nombre: 'Kandella Canela',
  lema: 'ojo de sapo',
  rol: 'Ojo de sapo. Historias en foto y video sobre lugares, oficios, rituales y memorias',
  palabrasPortada: ['Ojo', 'de sapo', 'Historias', 'con asombro'],
  intro: 'Voy por el mundo en busca de lo extraordinario, con mi ojo de sapo, una cámara, los bolsillos llenos de curiosidad y mi colección de mirabilias. Lo demás lo va poniendo el camino.',

  // Frase de la biografía de Instagram, en grande y sola, antes de «Sobre mí»
  chispa: { antes: 'Creo como quien enciende una', script: 'chispa' },

  medios: {
    hero: 'https://kandellacanela.github.io/portafolio-archivos/media/portada.jpg',
    marcas: 'https://kandellacanela.github.io/portafolio-archivos/media/marcas.jpg',
    nichos: 'https://kandellacanela.github.io/portafolio-archivos/media/f-sapo.jpg', // el sapo, detrás de la letra gigante «ojo de sapo»
    sobreMi: 'https://kandellacanela.github.io/portafolio-archivos/media/sobre.jpg',
    collage: ['https://kandellacanela.github.io/portafolio-archivos/media/c0.jpg', 'https://kandellacanela.github.io/portafolio-archivos/media/c1.jpg', 'https://kandellacanela.github.io/portafolio-archivos/media/c2.jpg', 'https://kandellacanela.github.io/portafolio-archivos/media/c3.jpg', 'https://kandellacanela.github.io/portafolio-archivos/media/c4.jpg', 'https://kandellacanela.github.io/portafolio-archivos/media/c5.jpg'] // la 2 y la 5 son horizontales
  },
  fotosNichos: ['https://kandellacanela.github.io/portafolio-archivos/media/f-muralla.jpg', 'https://kandellacanela.github.io/portafolio-archivos/media/f-cebolla.jpg', 'https://kandellacanela.github.io/portafolio-archivos/media/f-manto.jpg', 'https://kandellacanela.github.io/portafolio-archivos/media/f-mar.jpg'], // foto o video corto; la 1 y la 3 son horizontales, la 2 y la 4 verticales

  // Galería de fotografía, justo después de "Mi trabajo". La primera va grande; la segunda es vertical.
  fotografia: {
    titulo: 'Lo que ve el',
    script: 'ojo de sapo',
    nota: 'Calles, gestos y personas que me hicieron detenerme.',
    fotos: [
      { src: 'https://kandellacanela.github.io/portafolio-archivos/media/f-ituango.jpg', titulo: 'Punto de encuentro', pie: 'Ituango, Antioquia.', expo: 'Expuesta en el Encuentro de Fotografía de Palmira', expoUrl: 'https://www.instagram.com/encuentrofotopal/' }
    ],
    // Fotos pequeñas de Ituango, debajo de la grande (las cuadradas primero, la horizontal al final)
    serie: [
      { src: 'https://kandellacanela.github.io/portafolio-archivos/media/f-ituango-chiva.jpg', alt: 'Un señor con sombrero ayuda a una niña a subir a una chiva pintada', forma: 'cuadrada' },
      { src: 'https://kandellacanela.github.io/portafolio-archivos/media/f-ituango-cine.jpg', alt: 'Un hombre de espaldas mira una proyección en una sala de techo de madera', forma: 'cuadrada' },
      { src: 'https://kandellacanela.github.io/portafolio-archivos/media/f-ituango-bici.jpg', alt: 'Una niña sube una calle empujando su bicicleta', forma: 'horizontal' }
    ]
  },

  // Documental: video horizontal con sonido, más pequeño, acompañado de fotos del mismo viaje
  documental: {
    titulo: 'Isla Fuerte',
    lugar: 'Caribe colombiano',
    texto: 'Un marinero que vivió en México, Ecuador y Perú, se cansó del mar y se quedó. Una isla donde todavía se habla del Mohán, que se aparece con la cara de alguien que conoces.',
    ficha: 'Tráiler documental · 1 minuto · Mejor con sonido',
    video: 'https://kandellacanela.github.io/portafolio-archivos/media/isla-fuerte.mp4',
    fotos: [
      { src: 'https://kandellacanela.github.io/portafolio-archivos/media/f-retrato.jpg', pie: 'El Chino, que conoció todo el mar y escogió esta orilla.' },
      { src: 'https://kandellacanela.github.io/portafolio-archivos/media/f-trenzas.jpg', pie: 'Trenzar a la sombra: un oficio que pasa de manos a manos.' },
      { src: 'https://kandellacanela.github.io/portafolio-archivos/media/f-sombra.jpg', pie: 'El kiosco junto al mar, donde nadie tiene afán.' }
    ]
  },

  marcas: {
    titulo: 'Marcas que confiaron en mí',
    lista: [
      { nombre: 'Matt Experiencias', url: 'https://www.instagram.com/matt.experiencias/' },
      { nombre: 'Colombia en tus ojos Tours', url: 'https://www.instagram.com/colombiaentusojostours/' },
      { nombre: 'Vuela en Parapente', url: 'https://www.instagram.com/vuela_en_parapente/' }
    ]
  },

  contenido: {
    titulo: 'Mi trabajo',
    manifiesto: 'Mientras tanto, el mundo',
    nota: 'Una serie de viajes lentos para encontrar lo que casi no sale en las guías.',
    piezas: [
      { titulo: 'Medellín, habitar las ruedas del otro', tipo: 'Capítulo 1', nicho: 'Con Matt', src: 'https://kandellacanela.github.io/portafolio-archivos/media/medellin.mp4', completo: 'https://www.instagram.com/reel/DgySMartS0X/' },
      { titulo: 'Santa Fe de Antioquia', tipo: 'Capítulo 2', nicho: 'Con Colombia en tus ojos', src: 'https://kandellacanela.github.io/portafolio-archivos/media/santafe.mp4', completo: 'https://www.instagram.com/reel/Dg6ApnnNEV_/' },
      // video: el reel entero, con sonido y subtítulos, que se abre en el visor (el src es el adelanto de 14 s sin sonido)
      { titulo: 'Miedo a las alturas', tipo: 'Capítulo 3', nicho: 'Con Vuela en Parapente', src: 'https://kandellacanela.github.io/portafolio-archivos/media/parapente.mp4', video: 'https://kandellacanela.github.io/portafolio-archivos/media/parapente-completo.mp4', completo: 'https://www.instagram.com/p/DhmCa72IrpI/' }
    ]
  },

  nichos: {
    palabras: ['Lugares', 'Oficios', 'Rituales', 'Experiencias', 'Aventuras'],
    items: [
      { titulo: 'Viajes y lugares', texto: 'Llego despacio y dejo que el lugar hable primero.' },
      { titulo: 'Oficios y memoria', texto: 'Las manos que saben, los objetos que guardan y las historias que alguien decidió no olvidar.' },
      { titulo: 'Rituales y cultura', texto: 'Lo que repetimos para pedir, agradecer, celebrar o sentirnos parte de algo.' },
      { titulo: 'Destinos y experiencias', texto: 'Lo que se siente estar ahí, contado para que alguien más quiera vivirlo.' }
    ]
  },

  servicios: {
    titulo: 'Lo que puedo crear contigo',
    items: [
      { titulo: 'Crónicas de viaje para hoteles y destinos', texto: 'Cuento un lugar como se cuenta un secreto: con calma, con humor y con ganas de que vayas.' },
      { titulo: 'Fotografía contemplativa de lugares, personas y experiencias turísticas', texto: 'Me quedo hasta que la luz, un gesto o el silencio tengan algo que decir.' },
      { titulo: 'Videos UGC con alma para marcas', texto: 'Tu marca dentro de una historia vivida, contada en primera persona.' },
      { titulo: 'Guion y voz en off que despiertan asombro', texto: 'Busco la pregunta escondida en lo cotidiano y le pongo palabras.' },
      { titulo: 'Edición de foto y video con sentido', texto: 'Cada corte, cada color y cada pausa tienen una razón para estar ahí.' }
    ]
  },

  // Datos reales de Instagram (Windsor.ai), tomados el 23 de diciembre de 2026. Porcentajes sobre los seguidores con país conocido.
  instagram: {
    titulo: 'Una mirada que viaja',
    usuario: '@kandella.canela',
    url: 'https://www.instagram.com/kandella.canela/',
    texto: 'Mis historias se ven en buena parte del mundo hispanohablante, y cada vez más allá.',
    cifras: [
      { valor: '15,4 mil', texto: 'personas siguen mis historias' },
      { valor: '45', texto: 'países en mi comunidad' },
      { valor: '65 %', texto: 'de mi comunidad vive fuera de Colombia' },
      { valor: '76 %', texto: 'tienen entre 25 y 54 años' }
    ],
    paises: [
      { nombre: 'Colombia', pct: 35, n: 5356 },
      { nombre: 'México', pct: 18, n: 2703 },
      { nombre: 'Chile', pct: 8, n: 1186 },
      { nombre: 'España', pct: 6, n: 973 },
      { nombre: 'Argentina', pct: 6, n: 878 },
      { nombre: 'Perú', pct: 5, n: 729 },
      { nombre: 'Estados Unidos', pct: 5, n: 726 }
    ],
    ciudades: ['Bogotá', 'Medellín', 'Ciudad de México', 'Santiago de Chile', 'Lima', 'Cali', 'Caracas', 'Quito', 'Barranquilla', 'Madrid', 'Buenos Aires'],
    extra: 'Más de 1.200 seguidores en Europa y 800 en Estados Unidos y Canadá. En el último mes, más de 28 mil reproducciones; casi la mitad, de personas que todavía no me seguían.',
    fuente: 'Datos de Instagram, diciembre de 2026.'
  },

  sobreMi: {
    titulo: 'Soy Ella',
    parrafos: [
      'Creativa audiovisual de Medellín y la persona detrás de Kandella Canela. Grabo, edito, hago fotos y escribo.',
      'Sospecho que lo cotidiano guarda preguntas enormes: en lo que la gente repite, fabrica, recuerda o decide conservar hay una manera de entender el mundo. Mi trabajo es acercarme a eso, escucharlo y volverlo imagen y relato, con humor y admiración.',
      'Me mueven las ganas de conocer el mundo y de dejar que me sorprenda. Por eso le digo ojo de sapo a mi manera de mirar: me asomo a todo y me quedo un rato más donde otros pasan de largo.'
    ]
  },

  // Paquetes: una pestaña por paquete. Sin precios: las tarifas se mandan aparte, por mensaje.
  tarifas: {
    label: 'Paquetes',
    titulo: 'Escoge cómo lo',
    script: 'contamos',
    nota: 'Cada historia pide algo distinto. Cuéntame la tuya y te envío las tarifas con una propuesta a tu medida.',
    paquetes: [
      { nombre: 'Video UGC', meta: ['1 video', '15 a 60 s'],
        frase: 'Tu producto o servicio, contado en primera persona y listo para tus redes y anuncios.', incluye: [
        'Un video vertical de 15 a 60 segundos, contado en primera persona.',
        'Conozco tu marca a fondo: tu público, lo que ya has contado, tu competencia y tus referentes.',
        'Idea creativa y guion antes de grabar.',
        'Grabación y edición con mi mirada.',
        'Dos rondas de ajustes.'
      ] },
      { nombre: 'Pack UGC', meta: ['Video + fotografía'],
        frase: 'Una campaña completa, con videos y fotos que comparten la misma mirada.', incluye: [
        'Varios videos UGC y una selección de fotografías para una campaña, un lanzamiento o una temporada.',
        'Todo con una misma idea, un mismo tono y un mismo color.',
        'Te armo una propuesta a tu medida según cuántas piezas necesites.'
      ] },
      { nombre: 'Crónica de viaje', meta: ['Para hoteles y destinos', '1 capítulo de 60 a 90 s'],
        frase: 'No muestro solo el lugar: cuento lo que se siente estar ahí, como un capítulo de «Mientras tanto, el mundo».', incluye: [
        'Visito y vivo tu lugar: la estadía, la gente, los rincones y los rituales que lo hacen único.',
        'Investigo su historia y encuentro el hilo que la vuelve crónica.',
        'Guion y voz en off en primera persona, con humor y admiración.',
        'Rodaje cinematográfico, sonido del lugar y edición.',
        'Un capítulo de 60 a 90 segundos y una versión corta de 15 a 30 para anuncios.'
      ] },
      { nombre: 'Fotografía', meta: ['20 fotos', '100 fotos', '250 o más'],
        frase: 'Una galería editada de tu lugar, tu gente o tu experiencia.', incluye: [
        'Fotografía contemplativa de lugares, personas y experiencias.',
        'Entrego una galería editada, lista para usar en tu web, tus redes o tu prensa.',
        'Paquetes de 20 fotos, de 100 fotos y de 250 en adelante.'
      ] },
      { nombre: 'Historias en mi Instagram', meta: ['1 o varias historias', 'En @kandella.canela'],
        frase: 'Pruebo lo que haces y se lo cuento a mi comunidad tal como lo vivo.', incluye: [
        'Pruebo tu servicio o tu producto y lo cuento en mis historias de Instagram.',
        'Puede ser una sola historia o una serie de varias.',
        'Llega a una comunidad de 15,4 mil personas en 45 países.',
        'Te cuento formato y tiempos en una propuesta a la medida.'
      ] }
    ]
  },

  contacto: {
    titulo: '¿Qué historia quieres contar?',
    texto: 'Busco marcas, hoteles y proyectos de turismo, cultura y experiencias que quieran contar una historia con mirada propia.',
    email: 'ojodesapo.colectivo@gmail.com',
    // Formulario: se envía por correo (mensaje ya escrito) o por Instagram (se copia el mensaje y se abre el chat). Sin celular.
    form: {
      titulo: 'Háblame de tu proyecto',
      servicios: ['Video UGC', 'Crónica de viaje', 'Fotografía', 'Historias en mi Instagram', 'Guion y voz en off', 'Edición', 'Proyecto completo: idea, rodaje y edición'],
      instagram: 'https://ig.me/m/kandella.canela'
    }
  },

  redes: [{ nombre: 'Instagram', usuario: '@kandella.canela', url: 'https://www.instagram.com/kandella.canela/' }],
  footer: '© 2026 Kandella Canela · Plantilla de We Are Miiles'
};
