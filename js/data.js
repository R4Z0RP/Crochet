/* ==========================================================================
   Mi Cuaderno de Crochet — Datos educativos y patrones verificados
   ========================================================================== */

window.CROCHET_DATA = {
  /* ------------------------------------------------------------------------
     Emparejador de Hilo y Ganchillo
     ------------------------------------------------------------------------ */
  yarnMatcher: {
    fino: {
      amigurumi: {
        mm: '2.0 mm',
        us: 'B / 1',
        title: 'Algodón fino (4 cabos) para mini amigurumis',
        desc: 'Ideal para llaveros delicados y detalles pequeñitos como florecitas o mejillas.',
        golden: 'Regla amigurumi: bajamos 0.5 mm respecto a la etiqueta para que la trama cierre firme y no se vea el relleno.'
      },
      prenda: {
        mm: '2.5 – 3.0 mm',
        us: 'C / 2',
        title: 'Algodón fino para tejidos ligeros y calados',
        desc: 'Perfecto para cuellos suaves, pañoletas, apliques y proyectos delicados con caída fluida.',
        golden: 'Para prendas buscamos fluidez y suavidad: usa la aguja sugerida en la etiqueta o 0.5 mm más grande.'
      }
    },
    algodon: {
      amigurumi: {
        mm: '2.5 – 3.0 mm',
        us: 'C / 2',
        title: 'El combo #1 para aprender amigurumis',
        desc: 'Algodón 100% de 6 hebras (tipo DK/Sport) con aguja de 3.0 mm: los puntos se ven súper nítidos, no se abre la hebra y tus muñecos mantienen la forma.',
        golden: 'Tip estrella: elige un algodón claro (crema, durazno, azul cielo o amarillo) para tus primeras prácticas.'
      },
      prenda: {
        mm: '3.5 – 4.0 mm',
        us: 'E / 4 – G / 6',
        title: 'Algodón medio para bolsos, posavasos y tops',
        desc: 'Tejido fresco, suave y muy agradable de trabajar sin esfuerzo en la muñeca.',
        golden: 'Si ves que tu tejido queda muy rígido, sube medio milímetro de ganchillo.'
      }
    },
    medio: {
      amigurumi: {
        mm: '3.5 – 4.0 mm',
        us: 'E / 4 – G / 6',
        title: 'Lana acrílica o algodón grueso (Worsted)',
        desc: 'Tus amigurumis quedarán más grandecitos y rápidos de terminar. Muy cómodo si estás entrenando tus manos.',
        golden: 'Regla amigurumi: aunque la etiqueta diga 5 mm, usa 3.5 mm o 4.0 mm para que no queden huequitos.'
      },
      prenda: {
        mm: '5.0 mm',
        us: 'H / 8',
        title: 'El clásico todo terreno para bufandas y mantitas',
        desc: 'Rinde rápido, es calentito y perfecto para practicar filas de punto bajo, medio alto y punto alto.',
        golden: 'Súper recomendado si quieres hacer tu primera bufanda o granny square.'
      }
    },
    chenille: {
      amigurumi: {
        mm: '4.5 – 5.5 mm',
        us: '7 – I / 9',
        title: 'Hilo peluche / terciopelo (amigurumis gigantes y suaves)',
        desc: 'Da un acabado de peluche abrazable en muy pocas vueltas, aunque cuesta un poquito más ver cada punto al principio.',
        golden: 'Consejo vital: en chenille usa SIEMPRE marcador de puntos y evita tirar demasiado fuerte del anillo mágico para no romper la hebra.'
      },
      prenda: {
        mm: '6.0 – 7.0 mm',
        us: 'J / 10',
        title: 'Mantas nube y cojines mullidos',
        desc: 'Teje súper rápido con textura ultra suave. Ideal para mantas de sofá o cuellos de invierno.',
        golden: 'Trabaja con tensión relajada para conservar toda la esponjosidad del terciopelo.'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Agarre del Ganchillo
     ------------------------------------------------------------------------ */
  grips: {
    lapiz: {
      title: 'Agarre tipo lápiz (Pencil Grip)',
      desc: 'Sujetas el ganchillo exactamente como un lápiz al escribir, apoyando el dedo pulgar y el índice en la parte plana del mango.',
      bullets: [
        'Te da muchísima precisión para puntos pequeños y amigurumis.',
        'El movimiento nace de los dedos y la muñeca gira suave.',
        'Mantén los hombros relajados y la aguja apuntando ligeramente hacia ti.'
      ],
      svg: `
        <svg viewBox="0 0 340 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="16" y="12" width="308" height="96" rx="14" fill="#FFFDF9" stroke="rgba(122,104,94,0.18)"/>
          <!-- Hook shaft diagonal like a pencil -->
          <path d="M64 82 L248 34" stroke="#C95D42" stroke-width="9" stroke-linecap="round"/>
          <path d="M248 34 C260 30 266 24 257 21 C252 19 246 25 250 30" stroke="#7A685E" stroke-width="5" stroke-linecap="round" fill="none"/>
          <!-- Soft finger grip indicators -->
          <ellipse cx="174" cy="52" rx="22" ry="13" transform="rotate(-15 174 52)" fill="#F9E8E4" stroke="#C95D42" stroke-width="1.8" stroke-dasharray="4 3"/>
          <circle cx="160" cy="38" r="8" fill="#4F7B63" opacity="0.22"/>
          <circle cx="185" cy="66" r="8" fill="#4F7B63" opacity="0.22"/>
          <text x="170" y="99" text-anchor="middle" fill="#7A685E" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="600">Pulgar e índice en zona plana · Mayor precisión</text>
        </svg>
      `
    },
    cuchillo: {
      title: 'Agarre tipo cuchillo (Knife Grip)',
      desc: 'Tomas el mango desde arriba con la palma hacia abajo, como cuando sujetas un cuchillo de mesa, con el dedo índice guiando hacia la punta.',
      bullets: [
        'Es el favorito para amigurumis porque te da más fuerza sin forzar los dedos.',
        'Excelente cuando tejes con tensiones firmes o hilos un poco más gruesos.',
        'Evita apretar el puño: sujeta firme pero sin tensión en el antebrazo.'
      ],
      svg: `
        <svg viewBox="0 0 340 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="16" y="12" width="308" height="96" rx="14" fill="#FFFDF9" stroke="rgba(122,104,94,0.18)"/>
          <!-- Horizontal hook shaft -->
          <path d="M60 60 L256 60" stroke="#4F7B63" stroke-width="9" stroke-linecap="round"/>
          <path d="M256 60 C268 60 272 51 263 48 C257 46 253 53 257 57" stroke="#7A685E" stroke-width="5" stroke-linecap="round" fill="none"/>
          <!-- Palm over top -->
          <path d="M116 40 C143 26 196 28 213 44" stroke="#C95D42" stroke-width="2.2" stroke-dasharray="4 3" stroke-linecap="round"/>
          <circle cx="206" cy="50" r="9" fill="#C95D42" opacity="0.2"/>
          <text x="170" y="99" text-anchor="middle" fill="#7A685E" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="600">Palma por encima · Más fuerza y menos fatiga</text>
        </svg>
      `
    }
  },

  /* ------------------------------------------------------------------------
     Diccionario de los 10 Puntos Fundamentales
     ------------------------------------------------------------------------ */
  stitches: [
    {
      id: 'nudo-corredizo',
      name: 'Nudo Corredizo',
      aliases: 'Nudo deslizado · Inicio',
      category: 'inicio',
      categoryLabel: 'Inicio esencial',
      abbrEs: 'Inicio',
      abbrUs: 'Slip knot',
      abbrUk: 'Slip knot',
      turningChains: 'Base',
      heightPx: 0,
      summary: 'El primer nudito ajustable que engancha el hilo a tu aguja antes de hacer cualquier cadeneta.',
      whenUsed: 'Al empezar cadenas, bufandas, mantas, flores o piezas planas.',
      mnemonic: 'Piensa en un lacito que se aprieta suavemente cuando tiras de la hebra larga que va al ovillo.',
      symbolSvg: `
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M10 26 C10 14 26 14 26 22 C26 27 17 28 15 22 C13 16 19 9 27 9" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="18" cy="18" r="3" fill="currentColor"/>
        </svg>`,
      steps: [
        {
          title: 'Forma una "e" con el hilo',
          text: 'Deja unos 10 cm de colita al final y cruza la hebra larga (la que viene del ovillo) por detrás creando un pequeño círculo.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M60 82 C110 82 140 28 115 24 C90 20 90 76 150 76 L210 76" stroke="#C95D42" stroke-width="5" stroke-linecap="round"/><circle cx="115" cy="48" r="18" stroke="#4F7B63" stroke-width="2" stroke-dasharray="4 4"/></svg>`
        },
        {
          title: 'Saca un bucle por el centro',
          text: 'Mete el ganchillo (o tus dedos) dentro del círculo, atrapa la hebra larga que viene del ovillo y jálala hacia afuera formando un ojal.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M55 82 C95 82 125 65 130 48 C135 30 118 22 110 38 C102 54 128 76 175 76 L215 76" stroke="#C95D42" stroke-width="5" stroke-linecap="round"/><path d="M126 18 L126 52" stroke="#34251E" stroke-width="4" stroke-linecap="round"/><path d="M120 26 L126 16 L132 26" stroke="#34251E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
          title: 'Ajusta sobre el ganchillo',
          text: 'Introduce la aguja dentro del bucle y tira suavemente de ambos extremos hasta que quede cómodo (ni estrangulado ni demasiado flojo: debe deslizarse fácil).',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M40 56 L220 56" stroke="#7A685E" stroke-width="7" stroke-linecap="round"/><path d="M130 34 C146 34 146 78 130 78 C114 78 114 34 130 34Z" stroke="#C95D42" stroke-width="5"/><path d="M130 78 L130 98" stroke="#C95D42" stroke-width="5" stroke-linecap="round"/></svg>`
        }
      ]
    },
    {
      id: 'cadeneta',
      name: 'Cadeneta',
      aliases: 'Cadena · Punto cadena',
      category: 'inicio',
      categoryLabel: 'Inicio esencial',
      abbrEs: 'cad / pc',
      abbrUs: 'ch',
      abbrUk: 'ch',
      turningChains: 'Base',
      heightPx: 0,
      summary: 'Es la trenza base del crochet. Sirve para comenzar tejidos planos, dar altura al girar y crear tentáculos o asas.',
      whenUsed: 'Inicio de tejidos rectos, cadenas de subida, lazos, tallitos y tentáculos de pulpito.',
      mnemonic: 'Toma hilo y pásalo por el aro: ¡una trenza de "V" que nunca falla!',
      symbolSvg: `
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <ellipse cx="18" cy="18" rx="11" ry="6" stroke="currentColor" stroke-width="2.5"/>
        </svg>`,
      steps: [
        {
          title: 'Sujeta el nudo corredizo',
          text: 'Con el nudo deslizado en el ganchillo, sujeta la base del nudo con el pulgar e índice de tu mano izquierda para mantener tensión.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M45 55 L195 55" stroke="#7A685E" stroke-width="6" stroke-linecap="round"/><circle cx="135" cy="55" r="14" stroke="#C95D42" stroke-width="4.5"/><path d="M135 69 L135 96" stroke="#C95D42" stroke-width="4.5" stroke-linecap="round"/></svg>`
        },
        {
          title: 'Toma lazada (echa hebra)',
          text: 'Pasa el hilo por encima del ganchillo (de atrás hacia adelante) enganchándolo con la punta del gancho.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M45 58 L205 58" stroke="#7A685E" stroke-width="6" stroke-linecap="round"/><ellipse cx="122" cy="58" rx="10" ry="15" stroke="#C95D42" stroke-width="4.5"/><path d="M172 28 C184 28 184 86 168 92" stroke="#4F7B63" stroke-width="4.5" stroke-linecap="round"/><text x="180" y="22" fill="#4F7B63" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">Lazada</text></svg>`
        },
        {
          title: 'Pasa el hilo por el bucle',
          text: 'Desliza la punta hacia abajo y atraviesa el bucle que ya tenías en el gancho. ¡Acabas de hacer 1 cadeneta! Repite para formar una trencita pareja.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><ellipse cx="72" cy="55" rx="18" ry="9" stroke="#C95D42" stroke-width="4.5"/><ellipse cx="106" cy="55" rx="18" ry="9" stroke="#C95D42" stroke-width="4.5"/><ellipse cx="140" cy="55" rx="18" ry="9" stroke="#C95D42" stroke-width="4.5"/><ellipse cx="174" cy="55" rx="18" ry="9" stroke="#4F7B63" stroke-width="4.5"/><text x="130" y="94" text-anchor="middle" fill="#7A685E" font-size="11" font-weight="600" font-family="Plus Jakarta Sans">Cada "V" de la trenza cuenta como 1 cadena</text></svg>`
        }
      ]
    },
    {
      id: 'anillo-magico',
      name: 'Anillo Mágico',
      aliases: 'Círculo mágico · Aro deslizado',
      category: 'amigurumi',
      categoryLabel: 'Clave Amigurumi',
      abbrEs: 'AM',
      abbrUs: 'MR',
      abbrUk: 'MR',
      turningChains: '1 cad fijación',
      heightPx: 0,
      summary: 'El inicio estrella de TODOS los amigurumis: permite tejer los primeros 6 puntos y cerrar el centro por completo sin dejar agujero.',
      whenUsed: 'Vuelta 1 de cabezas, cuerpos, esferas, flores, gorros y casi cualquier pieza circular.',
      mnemonic: 'Envuelve dos dedos en X, teje dentro del aro y al final ¡jala la colita para ver la magia cerrar el centro!',
      symbolSvg: `
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M18 18m-2 0a2 2 0 1 0 4 0a4 4 0 1 0 -8 0a7 7 0 1 0 14 0a10 10 0 1 0 -20 0a12 12 0 0 0 12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`,
      steps: [
        {
          title: 'Envuelve tus dedos formando una X',
          text: 'Pon la colita corta sobre tu palma, da una vuelta alrededor de tus dedos índice y medio y cruza el hilo por encima formando una X.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><circle cx="130" cy="55" r="30" stroke="#C95D42" stroke-width="4.5"/><path d="M100 34 L160 76" stroke="#C95D42" stroke-width="4.5" stroke-linecap="round"/><path d="M160 34 L100 76" stroke="#4F7B63" stroke-width="4.5" stroke-linecap="round"/><text x="130" y="102" text-anchor="middle" fill="#7A685E" font-size="11" font-weight="600" font-family="Plus Jakarta Sans">Cruce en X sobre los dedos</text></svg>`
        },
        {
          title: 'Atrapa la hebra de atrás y haz 1 cadena',
          text: 'Mete el gancho por debajo de la primera hebra, engancha la segunda, gírala hacia arriba y haz 1 cadeneta para asegurar el anillo (esa cadena NO cuenta como punto).',
          svg: `<svg viewBox="0 0 260 110" fill="none"><circle cx="122" cy="58" r="28" stroke="#C95D42" stroke-width="4.5"/><circle cx="122" cy="28" r="7" fill="#4F7B63"/><text x="195" y="45" text-anchor="middle" fill="#4F7B63" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">1 cad para fijar</text><path d="M158 38 L134 30" stroke="#4F7B63" stroke-width="2"/></svg>`
        },
        {
          title: 'Teje 6 puntos bajos DENTRO del anillo',
          text: 'Saca tus dedos con cuidado sujetando el aro doble (la colita y el anillo juntos) y teje dentro los 6 puntos bajos que pida tu patrón.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><circle cx="130" cy="54" r="28" stroke="#C95D42" stroke-width="4" stroke-dasharray="5 3"/><circle cx="130" cy="26" r="5" fill="#4F7B63"/><circle cx="154" cy="40" r="5" fill="#4F7B63"/><circle cx="154" cy="68" r="5" fill="#4F7B63"/><circle cx="130" cy="82" r="5" fill="#4F7B63"/><circle cx="106" cy="68" r="5" fill="#4F7B63"/><circle cx="106" cy="40" r="5" fill="#4F7B63"/><text x="130" y="58" text-anchor="middle" fill="#34251E" font-size="12" font-weight="700" font-family="JetBrains Mono">6 pb</text></svg>`
        },
        {
          title: '¡Tira de la colita corta para cerrar!',
          text: 'Jala firme (pero sin romper si usas chenille) la hebra corta sobrante: verás cómo el agujero desaparece formando una florcita cerrada. Plan B si te cuesta: haz 2 cadenas y teje los 6 pb en la primera cadena.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><circle cx="120" cy="55" r="18" fill="#F9E8E4" stroke="#C95D42" stroke-width="5"/><path d="M138 55 L215 55" stroke="#4F7B63" stroke-width="4.5" stroke-linecap="round"/><path d="M204 46 L217 55 L204 64" stroke="#4F7B63" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="176" y="42" text-anchor="middle" fill="#4F7B63" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">Tira suave</text></svg>`
        }
      ]
    },
    {
      id: 'punto-enano',
      name: 'Punto Enano',
      aliases: 'Punto raso · Punto deslizado',
      category: 'altura',
      categoryLabel: 'Unión y remate',
      abbrEs: 'pe / pr / pd',
      abbrUs: 'sl st',
      abbrUk: 'ss / sl st',
      turningChains: '0 – 1 cad',
      heightPx: 18,
      summary: 'El punto más bajito y plano que existe. No añade altura: sirve para cerrar vueltas, unir piezas o avanzar sin dejar bulto.',
      whenUsed: 'Rematar amigurumis, cerrar vueltas en círculos, hacer tallitos finos y bordes prolijos.',
      mnemonic: 'Entra, saca hilo y pásalo DIRECTO por el bucle que ya tenías (todo en un solo paso).',
      symbolSvg: `
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="6" fill="currentColor"/>
        </svg>`,
      steps: [
        {
          title: 'Introduce el ganchillo en el punto',
          text: 'Pasa la aguja debajo de las dos hebras (la "V") del siguiente punto.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M50 75 Q130 62 210 75" stroke="#D8C8BC" stroke-width="10" stroke-linecap="round"/><path d="M130 22 L130 68" stroke="#C95D42" stroke-width="5" stroke-linecap="round"/><path d="M122 58 L130 70 L138 58" stroke="#C95D42" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
          title: 'Toma hebra y pásala por TODO de una vez',
          text: 'Engancha el hilo y sácalo a través del punto Y directamente a través del bucle que ya estaba en tu aguja. Te queda 1 bucle y cero altura.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M50 75 Q130 62 210 75" stroke="#D8C8BC" stroke-width="10" stroke-linecap="round"/><circle cx="130" cy="65" r="9" fill="#4F7B63"/><text x="130" y="34" text-anchor="middle" fill="#4F7B63" font-size="12" font-weight="700" font-family="Plus Jakarta Sans">1 solo movimiento · Altura mínima</text></svg>`
        }
      ]
    },
    {
      id: 'punto-bajo',
      name: 'Punto Bajo',
      aliases: 'Medio punto (Latam)',
      category: 'amigurumi',
      categoryLabel: 'Clave Amigurumi',
      abbrEs: 'pb / mp',
      abbrUs: 'sc',
      abbrUk: 'dc',
      turningChains: '1 cad',
      heightPx: 38,
      summary: 'EL REY del crochet y el punto que usa el 95% de los amigurumis. Crea un tejido compacto, bonito y sin huequitos.',
      whenUsed: 'Cuerpos de amigurumis, bolsos firmes, cestas, bordes y casi cualquier proyecto inicial.',
      mnemonic: 'Entra → saca hilo (2 bucles en el gancho) → toma hilo y cierra los 2 juntos.',
      symbolSvg: `
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M11 11 L25 25 M25 11 L11 25" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
        </svg>`,
      steps: [
        {
          title: 'Inserta el ganchillo en el punto',
          text: 'Pasa el gancho por debajo de las dos hebras superiores (la "V") del siguiente punto. Aún tienes 1 bucle en la aguja.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M40 78 L220 78" stroke="#E5D8CC" stroke-width="12" stroke-linecap="round"/><circle cx="115" cy="46" r="8" stroke="#C95D42" stroke-width="3.5"/><path d="M135 20 L135 72" stroke="#34251E" stroke-width="4" stroke-linecap="round"/><text x="130" y="100" text-anchor="middle" fill="#7A685E" font-size="11" font-weight="600" font-family="Plus Jakarta Sans">1 bucle en el gancho</text></svg>`
        },
        {
          title: 'Toma hebra y saca un bucle (2 en la aguja)',
          text: 'Engancha el hilo del ovillo y pásalo hacia adelante. Ahora verás exactamente 2 bucles montados sobre tu ganchillo.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M55 56 L205 56" stroke="#7A685E" stroke-width="6" stroke-linecap="round"/><ellipse cx="110" cy="56" rx="10" ry="18" stroke="#C95D42" stroke-width="4.5"/><ellipse cx="148" cy="56" rx="10" ry="18" stroke="#4F7B63" stroke-width="4.5"/><text x="130" y="96" text-anchor="middle" fill="#4F7B63" font-size="12" font-weight="700" font-family="Plus Jakarta Sans">2 bucles en el gancho</text></svg>`
        },
        {
          title: 'Cierra los 2 bucles juntos',
          text: 'Toma hebra otra vez y pásala a través de los 2 bucles al mismo tiempo. ¡Listo! Tip amigurumi: si enganchas el hilo por debajo (yarn under) en el paso 2, tus puntos quedan en forma de "X" súper cuadraditos.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M108 32 L152 76 M152 32 L108 76" stroke="#C95D42" stroke-width="6" stroke-linecap="round"/><text x="130" y="98" text-anchor="middle" fill="#34251E" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">¡Punto Bajo listo! (Símbolo × o +)</text></svg>`
        }
      ]
    },
    {
      id: 'aumento',
      name: 'Aumento',
      aliases: '2 puntos bajos en el mismo lugar',
      category: 'amigurumi',
      categoryLabel: 'Clave Amigurumi',
      abbrEs: 'aum / au',
      abbrUs: 'inc',
      abbrUk: 'inc',
      turningChains: 'Espiral',
      heightPx: 0,
      summary: 'Sirve para hacer crecer y ensanchar un amigurumi o un círculo plano. Simplemente tejes 2 puntos bajos dentro del MISMO huequito.',
      whenUsed: 'Para ensanchar cabezas, cuerpitos, posavasos, gorros y bases redondas.',
      mnemonic: 'Aumentar = dos puntos compartiendo la misma casita (forma una V abierta).',
      symbolSvg: `
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M10 10 L18 26 L26 10" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,
      steps: [
        {
          title: 'Teje un punto bajo normal',
          text: 'Inserta el ganchillo en el punto indicado y haz 1 punto bajo completo como siempre.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><circle cx="130" cy="80" r="9" fill="#E5D8CC" stroke="#7A685E" stroke-width="2.5"/><path d="M130 76 L104 34" stroke="#C95D42" stroke-width="5" stroke-linecap="round"/><text x="90" y="24" fill="#C95D42" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">1er pb</text></svg>`
        },
        {
          title: 'Vuelve a entrar EN EL MISMO punto',
          text: 'Sin avanzar al siguiente punto, vuelve a meter el ganchillo exactamente en el mismo agujerito y teje un segundo punto bajo.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><circle cx="130" cy="80" r="9" fill="#F9E8E4" stroke="#C95D42" stroke-width="2.5"/><path d="M130 76 L100 32 M130 76 L160 32" stroke="#C95D42" stroke-width="5" stroke-linecap="round"/><text x="92" y="24" fill="#C95D42" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">1º</text><text x="166" y="24" fill="#4F7B63" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">2º</text><text x="130" y="102" text-anchor="middle" fill="#7A685E" font-size="11" font-weight="600" font-family="Plus Jakarta Sans">De 1 punto de base nacen 2 puntos nuevos</text></svg>`
        }
      ]
    },
    {
      id: 'disminucion',
      name: 'Disminución Invisible',
      aliases: 'Menguado · 2 puntos cerrados juntos',
      category: 'amigurumi',
      categoryLabel: 'Clave Amigurumi',
      abbrEs: 'dism / dis',
      abbrUs: 'inv dec / dec',
      abbrUk: 'dec',
      turningChains: 'Espiral',
      heightPx: 0,
      summary: 'Convierte 2 puntos en 1 solo para cerrar tu amigurumi suavemente. Haciéndola "invisible" (solo por la hebra delantera) NO deja huecos.',
      whenUsed: 'Segunda mitad de cabezas, cuerpos, patitas y cierres de amigurumis.',
      mnemonic: 'Toma solo las 2 hebras de ADELANTE (FLO) de dos puntos seguidos y ciérralos como un punto bajo normal.',
      symbolSvg: `
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M10 26 L18 10 L26 26" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,
      steps: [
        {
          title: 'Toma la hebra DELANTERA del punto 1',
          text: 'Mira la parte superior del punto (parece una espiga o "V"). Mete el gancho de abajo hacia arriba tomando SOLO la hebra más cercana a ti (FLO).',
          svg: `<svg viewBox="0 0 260 110" fill="none"><ellipse cx="95" cy="64" rx="22" ry="10" stroke="#D8C8BC" stroke-width="4"/><path d="M74 68 Q95 79 116 68" stroke="#C95D42" stroke-width="5" stroke-linecap="round"/><ellipse cx="165" cy="64" rx="22" ry="10" stroke="#D8C8BC" stroke-width="4"/><text x="95" y="96" text-anchor="middle" fill="#C95D42" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">1ª hebra delantera</text></svg>`
        },
        {
          title: 'Sin tomar hilo, toma la hebra DELANTERA del punto 2',
          text: 'Gira un pelín el gancho y pasa enseguida por la hebra delantera (FLO) del siguiente punto. Ahora tienes 2 hebras delanteras + tu bucle inicial.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><ellipse cx="95" cy="64" rx="22" ry="10" stroke="#D8C8BC" stroke-width="4"/><ellipse cx="165" cy="64" rx="22" ry="10" stroke="#D8C8BC" stroke-width="4"/><path d="M74 68 Q95 79 116 68" stroke="#C95D42" stroke-width="5" stroke-linecap="round"/><path d="M144 68 Q165 79 186 68" stroke="#4F7B63" stroke-width="5" stroke-linecap="round"/><text x="130" y="34" text-anchor="middle" fill="#34251E" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">2 hebras delanteras en la aguja</text></svg>`
        },
        {
          title: 'Termina como un punto bajo normal',
          text: 'Toma hebra y pásala por esas 2 hebras delanteras (quedan 2 bucles en el gancho). Vuelve a tomar hebra y cierra los 2 bucles. ¡Nadie notará dónde disminuiste!',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M98 78 L130 30 L162 78" stroke="#4F7B63" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><text x="130" y="99" text-anchor="middle" fill="#4F7B63" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">2 puntos unidos en 1 · Sin agujeros</text></svg>`
        }
      ]
    },
    {
      id: 'medio-punto-alto',
      name: 'Medio Punto Alto',
      aliases: 'Media vareta · Punto medio',
      category: 'altura',
      categoryLabel: 'Alturas y textura',
      abbrEs: 'mpa / mv',
      abbrUs: 'hdc',
      abbrUk: 'htr',
      turningChains: '2 cad',
      heightPx: 58,
      summary: 'Un punto esponjoso y suavecito, a medio camino entre el punto bajo y el punto alto. Perfecto para bufandas, pétalos y orejitas.',
      whenUsed: 'Bufandas mullidas, gorros, pétalos de flores, hojas y bordes suaves.',
      mnemonic: 'Toma lazada ANTES de entrar → quedan 3 bucles → ¡cierras los 3 de un solo golpe!',
      symbolSvg: `
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M18 9 V27 M10 9 H26" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
        </svg>`,
      steps: [
        {
          title: 'Toma lazada ANTES de entrar',
          text: 'Enrolla el hilo sobre el ganchillo, inserta en el punto, toma hebra y sácala. Ahora tienes 3 bucles en tu aguja.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M45 55 L215 55" stroke="#7A685E" stroke-width="6" stroke-linecap="round"/><ellipse cx="95" cy="55" rx="9" ry="18" stroke="#C95D42" stroke-width="4"/><ellipse cx="130" cy="55" rx="9" ry="18" stroke="#DC9D2E" stroke-width="4"/><ellipse cx="165" cy="55" rx="9" ry="18" stroke="#4F7B63" stroke-width="4"/><text x="130" y="95" text-anchor="middle" fill="#34251E" font-size="12" font-weight="700" font-family="Plus Jakarta Sans">3 bucles en el gancho</text></svg>`
        },
        {
          title: 'Cierra los 3 bucles de una sola vez',
          text: 'Toma lazada una vez más y deslízala a través de los 3 bucles juntos. ¡El punto más acogedor!',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M130 24 V82 M96 24 H164" stroke="#C95D42" stroke-width="6" stroke-linecap="round"/><text x="130" y="102" text-anchor="middle" fill="#7A685E" font-size="11" font-weight="600" font-family="Plus Jakarta Sans">Símbolo T · Sube con 2 cadenas</text></svg>`
        }
      ]
    },
    {
      id: 'punto-alto',
      name: 'Punto Alto',
      aliases: 'Vareta · Macizo',
      category: 'altura',
      categoryLabel: 'Alturas y textura',
      abbrEs: 'pa / v',
      abbrUs: 'dc',
      abbrUk: 'tr',
      turningChains: '3 cad',
      heightPx: 82,
      summary: 'Alto, rápido y con linda caída. Con el punto alto avanzas súper rápido en mantas, tops, granny squares y ropita de amigurumi.',
      whenUsed: 'Granny squares (cuadritos de la abuela), mantas, bufandas, vestidos de muñecos y bolsos.',
      mnemonic: 'Lazada antes → 3 bucles → cierra 2 → vuelve a tomar hilo y cierra los otros 2 ("dos y dos").',
      symbolSvg: `
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M18 7 V29 M11 7 H25 M12 20 L24 14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
        </svg>`,
      steps: [
        {
          title: 'Lazada antes y saca hebra (3 bucles)',
          text: 'Toma hebra en el gancho, entra en el punto, engancha y saca hilo. Tendrás 3 bucles en la aguja.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M45 55 L215 55" stroke="#7A685E" stroke-width="6" stroke-linecap="round"/><ellipse cx="95" cy="55" rx="9" ry="18" stroke="#C95D42" stroke-width="4"/><ellipse cx="130" cy="55" rx="9" ry="18" stroke="#C95D42" stroke-width="4"/><ellipse cx="165" cy="55" rx="9" ry="18" stroke="#4F7B63" stroke-width="4"/><text x="130" y="95" text-anchor="middle" fill="#7A685E" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">3 bucles en el gancho</text></svg>`
        },
        {
          title: 'Cierra los primeros 2 bucles',
          text: 'Toma hebra y pásala solo por los primeros 2 bucles. Ahora te quedan 2 bucles en el gancho.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M55 55 L205 55" stroke="#7A685E" stroke-width="6" stroke-linecap="round"/><ellipse cx="112" cy="55" rx="10" ry="18" stroke="#C95D42" stroke-width="4.5"/><ellipse cx="148" cy="55" rx="10" ry="18" stroke="#4F7B63" stroke-width="4.5"/><text x="130" y="95" text-anchor="middle" fill="#C95D42" font-size="12" font-weight="700" font-family="Plus Jakarta Sans">Paso "dos" → quedan 2 bucles</text></svg>`
        },
        {
          title: 'Cierra los últimos 2 bucles',
          text: 'Toma hebra una última vez y pásala por los 2 bucles restantes. ¡Te quedó una columna elegante y suave!',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M130 20 V86 M102 20 H158 M112 60 L148 44" stroke="#C95D42" stroke-width="5.5" stroke-linecap="round"/><text x="130" y="103" text-anchor="middle" fill="#7A685E" font-size="10.5" font-weight="600" font-family="Plus Jakarta Sans">Símbolo Ŧ (1 lazada) · Sube con 3 cad</text></svg>`
        }
      ]
    },
    {
      id: 'punto-alto-doble',
      name: 'Punto Alto Doble',
      aliases: 'Vareta doble',
      category: 'altura',
      categoryLabel: 'Alturas y textura',
      abbrEs: 'pad / vd',
      abbrUs: 'tr',
      abbrUk: 'dtr',
      turningChains: '4 cad',
      heightPx: 106,
      summary: 'El punto más alto y calado de los básicos: se enrolla el hilo DOS veces antes de entrar y se cierra de dos en dos.',
      whenUsed: 'Encajes, pétalos grandes, hojas largas, chales aireados y corazones planos.',
      mnemonic: '2 lazadas antes (4 bucles) → cierra "dos, dos y dos" (3 veces).',
      symbolSvg: `
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M18 6 V30 M11 6 H25 M12 17 L24 12 M12 24 L24 19" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`,
      steps: [
        {
          title: 'Dos lazadas antes de entrar (4 bucles)',
          text: 'Enrolla el hilo DOS veces en el ganchillo, inserta en el punto y saca hilo. Verás 4 bucles en la aguja.',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M35 55 L225 55" stroke="#7A685E" stroke-width="6" stroke-linecap="round"/><ellipse cx="78" cy="55" rx="8" ry="17" stroke="#C95D42" stroke-width="3.8"/><ellipse cx="112" cy="55" rx="8" ry="17" stroke="#C95D42" stroke-width="3.8"/><ellipse cx="146" cy="55" rx="8" ry="17" stroke="#DC9D2E" stroke-width="3.8"/><ellipse cx="180" cy="55" rx="8" ry="17" stroke="#4F7B63" stroke-width="3.8"/><text x="130" y="95" text-anchor="middle" fill="#34251E" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">4 bucles en el gancho</text></svg>`
        },
        {
          title: 'Cierra de 2 en 2, tres veces',
          text: 'Toma hilo y pasa por 2 bucles (quedan 3) → toma hilo y pasa por 2 (quedan 2) → toma hilo y pasa por los últimos 2. ¡Listo!',
          svg: `<svg viewBox="0 0 260 110" fill="none"><path d="M130 16 V86 M104 16 H156 M112 46 L148 34 M112 66 L148 54" stroke="#C95D42" stroke-width="5" stroke-linecap="round"/><text x="130" y="103" text-anchor="middle" fill="#7A685E" font-size="10.5" font-weight="600" font-family="Plus Jakarta Sans">2 rayitas = 2 lazadas · Sube con 4 cad</text></svg>`
        }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     Tabla Completa de Abreviaturas (ES · Latam · US · UK)
     ------------------------------------------------------------------------ */
  abbreviations: [
    { es: 'cad / pc / c', latam: 'cadena / cadeneta', us: 'ch', uk: 'ch', meaning: 'Cadeneta base o de subida' },
    { es: 'AM', latam: 'anillo / círculo mágico', us: 'MR', uk: 'MR', meaning: 'Anillo mágico ajustable (inicio de amigurumis)' },
    { es: 'pe / pr', latam: 'pd (punto deslizado / raso)', us: 'sl st', uk: 'ss / sl st', meaning: 'Punto enano / raso para cerrar o unir sin altura' },
    { es: 'pb', latam: 'mp (medio punto)', us: 'sc', uk: 'dc', meaning: 'Punto bajo (el punto principal de los amigurumis)' },
    { es: 'mpa', latam: 'mv (media vareta)', us: 'hdc', uk: 'htr', meaning: 'Medio punto alto (se cierran 3 bucles juntos)' },
    { es: 'pa', latam: 'v (vareta / macizo)', us: 'dc', uk: 'tr', meaning: 'Punto alto (se cierra de 2 en 2)' },
    { es: 'pad', latam: 'vd (vareta doble)', us: 'tr', uk: 'dtr', meaning: 'Punto alto doble (2 lazadas antes de entrar)' },
    { es: 'aum / au', latam: 'aumento', us: 'inc', uk: 'inc', meaning: '2 puntos bajos tejidos dentro del mismo punto' },
    { es: 'aum3 / aum triple', latam: '3 pb en 1 pto', us: 'inc3 / 3 sc in next', uk: '3 dc in next', meaning: '3 puntos en el mismo hueco (crea esquinas)' },
    { es: 'dism / dis', latam: 'menguado / meng', us: 'dec / inv dec', uk: 'dec', meaning: 'Disminución: convierte 2 puntos en 1 solo' },
    { es: 'BLO', latam: 'HT (hebra trasera)', us: 'BLO', uk: 'BLO', meaning: 'Tejer tomando SOLO la hebra de atrás (crea borde o relieve)' },
    { es: 'FLO', latam: 'HD (hebra delantera)', us: 'FLO', uk: 'FLO', meaning: 'Tejer tomando SOLO la hebra más cercana a ti' },
    { es: 'V / Vta / R', latam: 'hilera / ronda', us: 'Rnd / R', uk: 'Rnd', meaning: 'Número de vuelta (en espiral) o fila (en recto)' },
    { es: '(...) × 6', latam: 'repetir 6 veces', us: '(...) × 6 / rep 6 times', uk: '*...* 6 times', meaning: 'Repite todo lo que está dentro del paréntesis 6 veces' },
    { es: '(24)', latam: 'total de puntos', us: '[24] / (24)', uk: '(24 sts)', meaning: 'Cantidad total de puntos que debes tener al terminar esa vuelta' },
    { es: 'rem / cerr', latam: 'cortar y asegurar', us: 'FO (fasten off)', uk: 'fasten off', meaning: 'Rematar el tejido y dejar hebra para esconder o coser' }
  ],

  /* ------------------------------------------------------------------------
     Técnicas Clave de Amigurumi y Crochet
     ------------------------------------------------------------------------ */
  techniques: [
    {
      title: 'Hebra delantera (FLO) vs Hebra trasera (BLO)',
      desc: 'Si miras tus puntos desde arriba, forman trencitas en "V". Normalmente metes el gancho debajo de AMBAS hebras. Cuando un patrón dice BLO, metes el gancho solo por la hebra más lejana; cuando dice FLO, solo por la más cercana.',
      rule: '¿Para qué sirve? BLO crea bordes planos (como la base de una maceta) y deja la hebra delantera libre para tejer tentáculos o volantes.',
      svg: `
        <svg viewBox="0 0 280 96" fill="none">
          <path d="M55 48 C82 28 118 28 140 48 C162 28 198 28 225 48" stroke="#4F7B63" stroke-width="5" stroke-linecap="round"/>
          <path d="M55 54 C82 74 118 74 140 54 C162 74 198 74 225 54" stroke="#C95D42" stroke-width="5" stroke-linecap="round"/>
          <text x="140" y="20" text-anchor="middle" fill="#4F7B63" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">BLO · Hebra trasera (lejos de ti)</text>
          <text x="140" y="88" text-anchor="middle" fill="#C95D42" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">FLO · Hebra delantera (cerca de ti)</text>
        </svg>`
    },
    {
      title: '¿Cuál es el derecho y cuál es el revés?',
      desc: 'Al tejer un amigurumi en espiral, la piececita tiende a curvarse sola hacia afuera dejando el revés a la vista. ¡Es súper normal! Hacia la vuelta 4 o 5 debes darle la vuelta como un calcetín.',
      rule: 'Truco inolvidable: "El fideo va dentro del plato". La colita corta del anillo mágico siempre debe quedar mirando hacia ADENTRO del muñeco.',
      svg: `
        <svg viewBox="0 0 280 96" fill="none">
          <path d="M75 34 C75 74 205 74 205 34" fill="#F9E8E4" stroke="#C95D42" stroke-width="4"/>
          <path d="M140 62 C136 45 152 38 148 22" stroke="#4F7B63" stroke-width="4" stroke-linecap="round"/>
          <text x="140" y="88" text-anchor="middle" fill="#34251E" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">La colita corta queda adentro del "cuenco"</text>
        </svg>`
    },
    {
      title: 'Tejer en espiral (sin cerrar cada vuelta)',
      desc: 'Los amigurumis se tejen en espiral continua: cuando terminas el último punto de una vuelta, NO haces punto enano ni cadeneta; simplemente tejes el primer punto de la siguiente vuelta encima del primero anterior.',
      rule: 'Regla de oro: pon tu marcador en el 1er punto de cada vuelta nueva y muévelo cada vez que vuelvas a llegar a él.',
      svg: `
        <svg viewBox="0 0 280 96" fill="none">
          <path d="M140 48 m-4 0 a4 4 0 1 0 8 0 a12 12 0 1 0 -24 0 a22 22 0 1 0 44 0 a32 32 0 1 0 -64 0" stroke="#C95D42" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="172" cy="48" r="7" fill="#DC9D2E" stroke="#34251E" stroke-width="2"/>
          <text x="224" y="52" text-anchor="middle" fill="#34251E" font-size="11" font-weight="700" font-family="Plus Jakarta Sans">Marcador</text>
        </svg>`
    },
    {
      title: 'Cambio de color súper limpio',
      desc: '¿Te quedaba un saltito raro al cambiar de amarillo a negro en una abejita? El secreto está en cambiar el color un instante ANTES de terminar el último punto del color viejo.',
      rule: 'Paso exacto: en el último punto del color A, cuando tengas 2 bucles en el gancho, cierra esos 2 bucles tomando el hilo del color B.',
      svg: `
        <svg viewBox="0 0 280 96" fill="none">
          <rect x="44" y="34" width="84" height="28" rx="14" fill="#DC9D2E"/>
          <rect x="134" y="34" width="102" height="28" rx="14" fill="#34251E"/>
          <circle cx="131" cy="48" r="10" fill="#FFFDF9" stroke="#C95D42" stroke-width="3"/>
          <text x="140" y="84" text-anchor="middle" fill="#7A685E" font-size="11" font-weight="600" font-family="Plus Jakarta Sans">Cierra los últimos 2 bucles ya con el nuevo color</text>
        </svg>`
    },
    {
      title: 'Cierre invisible perfecto (últimos 6 puntos)',
      desc: 'Cuando termines la última vuelta de 6 disminuciones (6 puntos), corta el hilo dejando 15 cm y enhebra tu aguja lanera.',
      rule: 'Pasa la aguja lanera SOLO por la hebra delantera (FLO) de los 6 puntos, tira con firmeza hasta que se frunza en un puntito liso, haz un nudito y esconde la hebra por dentro.',
      svg: `
        <svg viewBox="0 0 280 96" fill="none">
          <circle cx="140" cy="46" r="24" stroke="#C95D42" stroke-width="3.5" stroke-dasharray="6 4"/>
          <circle cx="140" cy="46" r="6" fill="#4F7B63"/>
          <path d="M164 46 L220 46" stroke="#4F7B63" stroke-width="3.5" stroke-linecap="round"/>
          <text x="140" y="88" text-anchor="middle" fill="#7A685E" font-size="11" font-weight="600" font-family="Plus Jakarta Sans">Pasa por las 6 hebras delanteras y jala</text>
        </svg>`
    },
    {
      title: 'Relleno firme y ojos de seguridad',
      desc: 'Coloca los ojos de seguridad ANTES de empezar las disminuciones fuertes (o cuando todavía quepan tus dedos dentro). Empieza a rellenar cuando falten unas 3 vueltas para cerrar.',
      rule: 'Mete el relleno en bolitas pequeñas repartiéndolo bien hacia los bordes: firme para que no pierda forma, pero sin estirar los puntos.',
      svg: `
        <svg viewBox="0 0 280 96" fill="none">
          <circle cx="140" cy="48" r="32" fill="#F9E8E4" stroke="#C95D42" stroke-width="3.5"/>
          <circle cx="126" cy="44" r="5" fill="#34251E"/>
          <circle cx="154" cy="44" r="5" fill="#34251E"/>
          <ellipse cx="118" cy="53" rx="5" ry="3" fill="#C95D42" opacity="0.45"/>
          <ellipse cx="162" cy="53" rx="5" ry="3" fill="#C95D42" opacity="0.45"/>
          <path d="M134 52 Q140 58 146 52" stroke="#34251E" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`
    }
  ],

  /* ------------------------------------------------------------------------
     S.O.S. Diagnóstico de Errores Comunes
     ------------------------------------------------------------------------ */
  sosGuides: [
    {
      symptom: '“Mi círculo plano se enrosca como un cuenco”',
      cause: 'Faltan aumentos en la vuelta o estás tejiendo demasiado apretado.',
      fix: 'Verifica que estés sumando 6 puntos en cada vuelta (6 → 12 → 18 → 24). Si cuentas bien y sigue apretado, prueba subir 0.5 mm de ganchillo o relaja un poco tu mano izquierda.'
    },
    {
      symptom: '“Mi círculo hace ondas o volantes en el borde”',
      cause: 'Hiciste aumentos de más en alguna vuelta y sobran puntos.',
      fix: 'Cuenta los puntos totales al final de la vuelta. Si te sobran, deshaz solo esa última vuelta (tirar del hilo deshace limpio sin dañar el trabajo) y vuelve a marcar el primer punto.'
    },
    {
      symptom: '“Se ve el relleno blanco entre los puntos”',
      cause: 'El ganchillo es muy grande para el hilo que estás usando, o pusiste demasiado relleno.',
      fix: 'Para el próximo amigurumi baja 0.5 mm o 1 mm el tamaño del ganchillo (regla de oro: aguja más pequeña = trama más cerrada). También ayuda hacer disminuciones invisibles (solo FLO).'
    },
    {
      symptom: '“Al terminar la vuelta me faltan o sobran 1 o 2 puntos”',
      cause: 'Es lo más normal del mundo al aprender: a veces nos saltamos el primer punto o tejemos dos veces el último.',
      fix: 'Si solo te falta 1 punto en un amigurumi, ¡no pasa nada! Haz 1 aumento discreto al final para cuadrar el total y sigue tranquila. Usa siempre el marcador en el PRIMER punto.'
    },
    {
      symptom: '“El agujero del anillo mágico se vuelve a abrir”',
      cause: 'Si cortaste la colita inicial muy al ras sin asegurarla, el hilo resbaladizo puede aflojarse.',
      fix: 'Después de tirar y cerrar el anillo mágico, enhebra esa colita por dentro del muñeco, haz un nudito pequeño en una hebra interior y escóndela dando 2 pasaditas.'
    },
    {
      symptom: '“Mi tejido recto (bufanda) se va encogiendo en los bordes”',
      cause: 'El último punto de cada fila suele quedar un poquito escondido e inclinado, y sin querer lo saltamos.',
      fix: 'Cuenta tus puntos cada 2 filas y coloca un marcador en el primer Y último punto de la fila. ¡Verás que los bordes quedan rectos como regla!'
    }
  ],

  /* ------------------------------------------------------------------------
     6 Amigurumis Fáciles (Patrones 100% Verificados Matemáticamente)
     ------------------------------------------------------------------------ */
  amigurumis: [
    {
      id: 'manzanita-esfera',
      name: 'Manzanita Esfera Kawaii',
      level: 1,
      levelLabel: 'Nivel 1 · Tu primer amigurumi',
      time: '35 min',
      hook: '3.0 mm',
      size: '~6 cm',
      image: './assets/images/amigurumi-esfera.jpg',
      colors: ['#D67B5C', '#6B8E72', '#6C4F3D'],
      skills: ['Anillo mágico', 'Aumentos', 'Disminuciones', 'Cierre invisible'],
      desc: 'El proyecto perfecto para estrenarte: una esfera adorable convertida en manzanita con hojita y tallo. Si puedes tejer esto, ¡ya sabes hacer la base de cualquier amigurumi!',
      materials: [
        'Hilo algodón durazno o rojo (~15 g)',
        'Poquito de hilo verde salvia (hoja) y café (tallito)',
        'Ganchillo de 3.0 mm',
        'Ojos de seguridad de 6 mm (o hilo negro para bordar)',
        'Relleno siliconado, marcador y aguja lanera'
      ],
      parts: [
        {
          title: 'Cuerpo de la manzanita (Color durazno/rojo)',
          rounds: [
            { id: 'v1', label: 'V1', es: 'Anillo mágico de 6 pb', us: 'Magic ring of 6 sc', count: 6, color: '#D67B5C' },
            { id: 'v2', label: 'V2', es: '6 aum', us: '6 inc', count: 12, color: '#D67B5C' },
            { id: 'v3', label: 'V3', es: '(1 pb, 1 aum) × 6', us: '(1 sc, 1 inc) × 6', count: 18, color: '#D67B5C' },
            { id: 'v4', label: 'V4', es: '(2 pb, 1 aum) × 6', us: '(2 sc, 1 inc) × 6', count: 24, color: '#D67B5C' },
            { id: 'v5-8', label: 'V5–V8', es: '24 pb en cada vuelta (4 vueltas seguidas)', us: '24 sc per round (4 rounds)', count: 24, color: '#D67B5C', note: 'Al terminar V8, coloca los ojos de seguridad entre V6 y V7 con 4 puntos de separación y borda una sonrisita y mejillas.' },
            { id: 'v9', label: 'V9', es: '(2 pb, 1 dism) × 6', us: '(2 sc, 1 inv dec) × 6', count: 18, color: '#D67B5C' },
            { id: 'v10', label: 'V10', es: '(1 pb, 1 dism) × 6', us: '(1 sc, 1 inv dec) × 6', count: 12, color: '#D67B5C', note: 'Rellena ahora con firmeza dando forma redondita.' },
            { id: 'v11', label: 'V11', es: '6 dism → Cierre invisible', us: '6 inv dec → Invisible finish', count: 6, color: '#D67B5C', note: 'Deja 20 cm de hebra, cierra con aguja lanera por las 6 hebras delanteras y atraviesa de abajo hacia arriba tirando un pelín para hundir el centro.' }
          ]
        },
        {
          title: 'Hojita (Color verde salvia)',
          rounds: [
            { id: 'h1', label: 'Base', es: 'Teje 5 cad', us: 'Ch 5', count: 5, color: '#6B8E72' },
            { id: 'h2', label: 'Fila 1', es: 'Desde la 2ª cad del gancho: 1 pe, 1 pb, 1 mpa, 1 pb. Remata dejando hebra.', us: 'From 2nd ch from hook: 1 sl st, 1 sc, 1 hdc, 1 sc. FO with tail.', count: 4, color: '#6B8E72' }
          ]
        },
        {
          title: 'Tallito (Color café)',
          rounds: [
            { id: 't1', label: 'Tallo', es: 'Teje 4 cad. Desde la 2ª cad: 3 pe. Remata dejando hebra.', us: 'Ch 4. From 2nd ch: 3 sl st. FO with tail.', count: 3, color: '#6C4F3D' }
          ]
        }
      ],
      assembly: [
        'Cose el tallito exactamente en el hundimiento superior de la manzanita.',
        'Cose la base de la hojita pegadita al tallo apuntando hacia un lado.',
        'Si quieres convertirla en llavero, pasa una argolla por el centro superior antes de esconder los hilos. ¡Ya tejiste tu primer amigurumi!'
      ]
    },
    {
      id: 'abejita-miel',
      name: 'Abejita Gordita "Miel"',
      level: 1,
      levelLabel: 'Nivel 1 · Favorita de internet',
      time: '50 min',
      hook: '3.0 mm',
      size: '~8 cm',
      image: './assets/images/amigurumi-abeja.jpg',
      colors: ['#E3AF3A', '#4A3222', '#F8F4EC', '#E79B9B'],
      skills: ['Cambio de color', 'Cuerpo 1 pieza', 'Alitas sencillas', 'Bordado carita'],
      desc: 'El amigurumi más famoso para aprender porque el cuerpo entero se teje sin coser y te enseña el secreto de hacer rayitas con cambio de color súper limpio.',
      materials: [
        'Algodón amarillo miel (~20 g), café oscuro o negro (~10 g) y blanco crema (~5 g)',
        'Poquito de hilo rosado para las mejillas',
        'Ganchillo de 3.0 mm',
        'Ojos de seguridad de 8 mm',
        'Relleno siliconado, marcador y aguja lanera'
      ],
      parts: [
        {
          title: 'Cuerpo (Amarillo miel y Café oscuro)',
          rounds: [
            { id: 'v1', label: 'V1', es: 'Amarillo: Anillo mágico de 6 pb', us: 'Yellow: MR of 6 sc', count: 6, color: '#E3AF3A' },
            { id: 'v2', label: 'V2', es: 'Amarillo: 6 aum', us: 'Yellow: 6 inc', count: 12, color: '#E3AF3A' },
            { id: 'v3', label: 'V3', es: 'Amarillo: (1 pb, 1 aum) × 6', us: 'Yellow: (1 sc, 1 inc) × 6', count: 18, color: '#E3AF3A' },
            { id: 'v4', label: 'V4', es: 'Amarillo: (2 pb, 1 aum) × 6', us: 'Yellow: (2 sc, 1 inc) × 6', count: 24, color: '#E3AF3A' },
            { id: 'v5', label: 'V5', es: 'Amarillo: (3 pb, 1 aum) × 6', us: 'Yellow: (3 sc, 1 inc) × 6', count: 30, color: '#E3AF3A' },
            { id: 'v6-7', label: 'V6–V7', es: 'Amarillo: 30 pb (2 vueltas)', us: 'Yellow: 30 sc (2 rounds)', count: 30, color: '#E3AF3A', note: 'En la última lazada del punto 30 de la V7 cambia al hilo café oscuro.' },
            { id: 'v8-9', label: 'V8–V9', es: 'Café oscuro: 30 pb (2 vueltas — 1ª rayita)', us: 'Dark brown: 30 sc (2 rounds — stripe 1)', count: 30, color: '#4A3222' },
            { id: 'v10-11', label: 'V10–V11', es: 'Amarillo: 30 pb (2 vueltas)', us: 'Yellow: 30 sc (2 rounds)', count: 30, color: '#E3AF3A' },
            { id: 'v12-13', label: 'V12–V13', es: 'Café oscuro: 30 pb (2 vueltas — 2ª rayita)', us: 'Dark brown: 30 sc (2 rounds — stripe 2)', count: 30, color: '#4A3222' },
            { id: 'v14-15', label: 'V14–V15', es: 'Amarillo: 30 pb (2 vueltas)', us: 'Yellow: 30 sc (2 rounds)', count: 30, color: '#E3AF3A', note: '¡Pausa para la carita! Coloca los ojos entre V4 y V5 con 6 puntos entre ellos, borda sonrisa negra y 2 mejillas rosadas.' },
            { id: 'v16', label: 'V16', es: 'Amarillo: (3 pb, 1 dism) × 6', us: 'Yellow: (3 sc, 1 inv dec) × 6', count: 24, color: '#E3AF3A' },
            { id: 'v17', label: 'V17', es: 'Amarillo: (2 pb, 1 dism) × 6', us: 'Yellow: (2 sc, 1 inv dec) × 6', count: 18, color: '#E3AF3A', note: 'Empieza a rellenar bien firme para que quede gordita.' },
            { id: 'v18', label: 'V18', es: 'Amarillo: (1 pb, 1 dism) × 6', us: 'Yellow: (1 sc, 1 inv dec) × 6', count: 12, color: '#E3AF3A', note: 'Termina de rellenar la colita.' },
            { id: 'v19', label: 'V19', es: 'Amarillo: 6 dism → Cierre invisible', us: 'Yellow: 6 inv dec → Invisible finish', count: 6, color: '#E3AF3A' }
          ]
        },
        {
          title: 'Alitas × 2 piezas (Color blanco crema)',
          rounds: [
            { id: 'a1', label: 'V1', es: 'Anillo mágico de 6 pb', us: 'MR of 6 sc', count: 6, color: '#F8F4EC' },
            { id: 'a2', label: 'V2', es: '6 aum', us: '6 inc', count: 12, color: '#F8F4EC' },
            { id: 'a3-4', label: 'V3–V4', es: '12 pb (2 vueltas). Aplana sin rellenar y remata con hebra larga.', us: '12 sc (2 rounds). Flatten without stuffing and FO with tail.', count: 12, color: '#F8F4EC' }
          ]
        },
        {
          title: 'Antenitas opcionales × 2 (Color café oscuro)',
          rounds: [
            { id: 'ant', label: 'Antena', es: 'Teje 5 cad. Desde la 2ª cad: 4 pe. Remata dejando hebra.', us: 'Ch 5. From 2nd ch: 4 sl st. FO with tail.', count: 4, color: '#4A3222' }
          ]
        }
      ],
      assembly: [
        'Sujeta las dos alitas blancas con alfileres sobre la parte superior de la primera franja oscura (V8–V9), ligeramente inclinadas hacia atrás, y cóselas.',
        'Si tejiste las antenitas, cóselas delante de la primera franja oscura (entre V6 y V7) separadas por 3 puntos.',
        'Esconde todas las hebras por dentro del cuerpo y dales un apretoncito suave para acomodar el relleno.'
      ]
    },
    {
      id: 'ballenita-nube',
      name: 'Ballenita Bebé "Nube"',
      level: 2,
      levelLabel: 'Nivel 2 · Fácil con detalles',
      time: '55 min',
      hook: '3.0 mm',
      size: '~9 cm',
      image: './assets/images/amigurumi-ballena.jpg',
      colors: ['#85A5BC', '#F7F1E5', '#E8A5AE'],
      skills: ['Barriguita en BLO', 'Aletas sin relleno', 'Cola en dos lóbulos'],
      desc: 'Súper tierna y redondita. Te enseña a usar la hebra trasera (BLO) para marcar una división limpia entre el lomo azul y la barriguita crema.',
      materials: [
        'Algodón azul pastel (~20 g) y crema/blanco (~10 g)',
        'Hilo rosa suave para las mejillas',
        'Ganchillo de 3.0 mm',
        'Ojos de seguridad de 8 mm',
        'Relleno, alfileres, marcador y aguja lanera'
      ],
      parts: [
        {
          title: 'Cuerpo (Azul pastel y Crema)',
          rounds: [
            { id: 'v1', label: 'V1', es: 'Azul: Anillo mágico de 6 pb', us: 'Blue: MR of 6 sc', count: 6, color: '#85A5BC' },
            { id: 'v2', label: 'V2', es: 'Azul: 6 aum', us: 'Blue: 6 inc', count: 12, color: '#85A5BC' },
            { id: 'v3', label: 'V3', es: 'Azul: (1 pb, 1 aum) × 6', us: 'Blue: (1 sc, 1 inc) × 6', count: 18, color: '#85A5BC' },
            { id: 'v4', label: 'V4', es: 'Azul: (2 pb, 1 aum) × 6', us: 'Blue: (2 sc, 1 inc) × 6', count: 24, color: '#85A5BC' },
            { id: 'v5', label: 'V5', es: 'Azul: (3 pb, 1 aum) × 6', us: 'Blue: (3 sc, 1 inc) × 6', count: 30, color: '#85A5BC' },
            { id: 'v6-9', label: 'V6–V9', es: 'Azul: 30 pb (4 vueltas)', us: 'Blue: 30 sc (4 rounds)', count: 30, color: '#85A5BC', note: 'Cambia al color crema en la última lazada de la V9.' },
            { id: 'v10', label: 'V10', es: 'Crema (en BLO): 30 pb solo por la hebra trasera', us: 'Cream (BLO): 30 sc in back loops only', count: 30, color: '#F7F1E5', note: 'Coloca ojos de seguridad de 8 mm entre V8 y V9 con 7 puntos de separación y borda mejillitas rosadas justo debajo.' },
            { id: 'v11', label: 'V11', es: 'Crema: (3 pb, 1 dism) × 6', us: 'Cream: (3 sc, 1 inv dec) × 6', count: 24, color: '#F7F1E5' },
            { id: 'v12', label: 'V12', es: 'Crema: (2 pb, 1 dism) × 6', us: 'Cream: (2 sc, 1 inv dec) × 6', count: 18, color: '#F7F1E5', note: 'Rellena con firmeza manteniendo la base ligeramente planita.' },
            { id: 'v13', label: 'V13', es: 'Crema: (1 pb, 1 dism) × 6', us: 'Cream: (1 sc, 1 inv dec) × 6', count: 12, color: '#F7F1E5' },
            { id: 'v14', label: 'V14', es: 'Crema: 6 dism → Cierre invisible', us: 'Cream: 6 inv dec → Invisible finish', count: 6, color: '#F7F1E5' }
          ]
        },
        {
          title: 'Aletas laterales × 2 (Azul pastel)',
          rounds: [
            { id: 'al1', label: 'V1', es: 'Anillo mágico de 6 pb', us: 'MR of 6 sc', count: 6, color: '#85A5BC' },
            { id: 'al2', label: 'V2', es: '(1 pb, 1 aum) × 3', us: '(1 sc, 1 inc) × 3', count: 9, color: '#85A5BC' },
            { id: 'al3', label: 'V3', es: '9 pb. Dobla por la mitad y cierra con 4 pb. Deja hebra larga.', us: '9 sc. Fold flat and close with 4 sc. FO with tail.', count: 9, color: '#85A5BC' }
          ]
        },
        {
          title: 'Cola × 2 lóbulos (Azul pastel)',
          rounds: [
            { id: 'c1', label: 'V1', es: 'Anillo mágico de 5 pb', us: 'MR of 5 sc', count: 5, color: '#85A5BC' },
            { id: 'c2', label: 'V2', es: '5 aum', us: '5 inc', count: 10, color: '#85A5BC' },
            { id: 'c3', label: 'V3', es: '10 pb. Aplana sin rellenar y remata dejando hebra.', us: '10 sc. Flatten unstuffed and FO with tail.', count: 10, color: '#85A5BC' }
          ]
        }
      ],
      assembly: [
        'Cose las dos aletas laterales justo en la línea de unión azul-crema (V9–V10), a unos 2 puntos detrás de cada ojo.',
        'Une los dos lóbulos de la cola por su base y cóselos centrados en la parte trasera de la ballenita (entre V8 y V10) formando una "V" abierta.',
        'Asegura y esconde las hebras por dentro de la barriguita.'
      ]
    },
    {
      id: 'corazon-esponjoso',
      name: 'Corazón Esponjoso de Regalo',
      level: 2,
      levelLabel: 'Nivel 2 · Unión sin costura',
      time: '45 min',
      hook: '3.0 mm',
      size: '~7 cm',
      image: './assets/images/amigurumi-corazon.jpg',
      colors: ['#C95D42'],
      skills: ['Unir 2 piezas tejiendo', 'Solo 1 color', 'Ideal para llavero'],
      desc: 'Un detalle precioso y súper rápido en un solo color. Aprenderás la técnica mágica de unir dos piececitas directamente con el ganchillo (la misma que se usa para unir piernas en muñecos).',
      materials: [
        'Algodón terracota, rojo o rosado (~15 g)',
        'Ganchillo de 3.0 mm',
        'Relleno siliconado',
        'Marcador de puntos y aguja lanera'
      ],
      parts: [
        {
          title: 'Parte superior — Teje 2 lóbulos iguales',
          rounds: [
            { id: 'l1', label: 'V1', es: 'Anillo mágico de 6 pb', us: 'MR of 6 sc', count: 6, color: '#C95D42' },
            { id: 'l2', label: 'V2', es: '6 aum', us: '6 inc', count: 12, color: '#C95D42' },
            { id: 'l3', label: 'V3', es: '(1 pb, 1 aum) × 6', us: '(1 sc, 1 inc) × 6', count: 18, color: '#C95D42' },
            { id: 'l4-5', label: 'V4–V5', es: '18 pb (2 vueltas)', us: '18 sc (2 rounds)', count: 18, color: '#C95D42', note: '1er lóbulo: remata con 1 pe y corta dejando 10 cm. 2º lóbulo: ¡NO cortes el hilo! Sigue a la V6.' }
          ]
        },
        {
          title: 'Unión y cuerpo del corazón',
          rounds: [
            { id: 'v6', label: 'V6', es: 'Unión: teje 18 pb alrededor del 1er lóbulo y continúa con 18 pb alrededor del 2º lóbulo', us: 'Join: 18 sc around 1st lobe, then 18 sc around 2nd lobe', count: 36, color: '#C95D42', note: 'Usa la colita que dejaste del 1er lóbulo para dar 2 puntaditas y cerrar cualquier huequito en el centro.' },
            { id: 'v7-8', label: 'V7–V8', es: '36 pb (2 vueltas)', us: '36 sc (2 rounds)', count: 36, color: '#C95D42' },
            { id: 'v9', label: 'V9', es: '(4 pb, 1 dism) × 6', us: '(4 sc, 1 inv dec) × 6', count: 30, color: '#C95D42' },
            { id: 'v10', label: 'V10', es: '30 pb', us: '30 sc', count: 30, color: '#C95D42' },
            { id: 'v11', label: 'V11', es: '(3 pb, 1 dism) × 6', us: '(3 sc, 1 inv dec) × 6', count: 24, color: '#C95D42' },
            { id: 'v12', label: 'V12', es: '(2 pb, 1 dism) × 6', us: '(2 sc, 1 inv dec) × 6', count: 18, color: '#C95D42', note: 'Empieza a rellenar empujando algodón dentro de ambos lóbulos superiores.' },
            { id: 'v13', label: 'V13', es: '(1 pb, 1 dism) × 6', us: '(1 sc, 1 inv dec) × 6', count: 12, color: '#C95D42', note: 'Termina de rellenar firme hasta la puntita.' },
            { id: 'v14', label: 'V14', es: '6 dism → Cierre invisible', us: '6 inv dec → Invisible finish', count: 6, color: '#C95D42' }
          ]
        }
      ],
      assembly: [
        'Con la aguja lanera, cierra los últimos 6 puntos con cierre invisible dejando la punta inferior del corazón bien definida.',
        'Da un masajito suave con tus manos para emparejar el relleno en los dos lóbulos.',
        'Opcional: teje una cadeneta de 20 puntos y cósela en el centro superior para colgarlo del bolso o las llaves.'
      ]
    },
    {
      id: 'pulpito-rizado',
      name: 'Pulpito de Tentáculos Rizados',
      level: 2,
      levelLabel: 'Nivel 2 · Sin coser tentáculos',
      time: '65 min',
      hook: '3.0 mm',
      size: '~8 cm',
      image: './assets/images/amigurumi-pulpo.jpg',
      colors: ['#D68273'],
      skills: ['Cadenas rizadas', 'BLO / FLO', 'Sin costuras'],
      desc: '¡Cero piezas que coser! Los 8 tentáculos espirales nacen directamente de las hebras delanteras que dejaste libres en la base de la cabecita. Se rizan solos como por arte de magia.',
      materials: [
        'Algodón coral, rosa polvo o lila (~25 g)',
        'Hilo negro delgado para bordar sonrisa',
        'Ganchillo de 3.0 mm',
        'Ojos de seguridad de 8 mm',
        'Relleno, marcador y aguja lanera'
      ],
      parts: [
        {
          title: 'Cabecita del pulpito',
          rounds: [
            { id: 'v1', label: 'V1', es: 'Anillo mágico de 6 pb', us: 'MR of 6 sc', count: 6, color: '#D68273' },
            { id: 'v2', label: 'V2', es: '6 aum', us: '6 inc', count: 12, color: '#D68273' },
            { id: 'v3', label: 'V3', es: '(1 pb, 1 aum) × 6', us: '(1 sc, 1 inc) × 6', count: 18, color: '#D68273' },
            { id: 'v4', label: 'V4', es: '(2 pb, 1 aum) × 6', us: '(2 sc, 1 inc) × 6', count: 24, color: '#D68273' },
            { id: 'v5', label: 'V5', es: '(3 pb, 1 aum) × 6', us: '(3 sc, 1 inc) × 6', count: 30, color: '#D68273' },
            { id: 'v6-10', label: 'V6–V10', es: '30 pb (5 vueltas)', us: '30 sc (5 rounds)', count: 30, color: '#D68273', note: 'Coloca los ojos de seguridad entre V8 y V9 separados por 5 puntos y borda una sonrisita tierna en el medio.' },
            { id: 'v11', label: 'V11', es: '(3 pb, 1 dism) × 6', us: '(3 sc, 1 inv dec) × 6', count: 24, color: '#D68273' },
            { id: 'v12', label: 'V12', es: 'En BLO (solo hebra trasera): (2 pb, 1 dism) × 6', us: 'In BLO (back loops only): (2 sc, 1 inv dec) × 6', count: 18, color: '#D68273', note: '¡Súper importante! Tejer en BLO deja 24 hebras delanteras libres afuera para enganchar los 8 tentáculos. Empieza a rellenar.' },
            { id: 'v13', label: 'V13', es: '(1 pb, 1 dism) × 6', us: '(1 sc, 1 inv dec) × 6', count: 12, color: '#D68273', note: 'Termina de rellenar bien redondito.' },
            { id: 'v14', label: 'V14', es: '6 dism → Cierre invisible y esconde la hebra', us: '6 inv dec → Invisible finish & weave end', count: 6, color: '#D68273' }
          ]
        },
        {
          title: '8 Tentáculos Rizados (Sobre las 24 hebras libres FLO de la V12)',
          rounds: [
            { id: 't-eng', label: 'Inicio', es: 'Con la cabeza boca abajo, engancha hilo con 1 pe en la primera hebra libre FLO de la V12.', us: 'Hold head upside down, join yarn with 1 sl st in first free FLO of R12.', count: 1, color: '#D68273' },
            { id: 't-1', label: 'Tent. 1–4', es: 'Repite 4 veces: teje 16 cad; regresando desde la 2ª cad haz 2 pb en cada cadena (30 pb en total); une con 1 pe en la siguiente hebra FLO y avanza con 1 pb en las 2 hebras FLO siguientes.', us: 'Repeat 4×: ch 16; from 2nd ch work 2 sc in each ch (30 sc); sl st in next FLO, 1 sc in each of next 2 FLOs.', count: 12, color: '#D68273', note: '¡No te asustes si se enrosca mientras lo tejes: esa es la magia del espiral!' },
            { id: 't-2', label: 'Tent. 5–8', es: 'Repite otras 4 veces exactamente igual hasta completar los 8 tentáculos alrededor de las 24 hebras (8 × 3 = 24). Cierra con 1 pe y esconde la hebra dentro de la cabeza.', us: 'Repeat 4 more times to complete all 8 curly tentacles around the 24 loops. Sl st to join and hide yarn tail inside.', count: 12, color: '#D68273' }
          ]
        }
      ],
      assembly: [
        'Enrolla cada tentáculo suavemente con tus dedos en el sentido del rizo para que quede bien definido.',
        'Verifica que todas las hebras queden escondidas dentro de la cabeza con la aguja lanera. ¡Listo para decorar tu escritorio!'
      ]
    },
    {
      id: 'cactus-maceta',
      name: 'Mini Cactus en Macetita',
      level: 3,
      levelLabel: 'Nivel 3 · Proyecto completo',
      time: '75 min',
      hook: '3.0 mm',
      size: '~10 cm',
      image: './assets/images/amigurumi-cactus.jpg',
      colors: ['#8BA87F', '#C16E4A', '#593B2C', '#F2B5BE'],
      skills: ['Base plana BLO', 'Borde FLO', 'Múltiples piezas', 'Flor de 5 pétalos'],
      desc: 'Una plantita que nunca necesita agua. Combina todo lo que has aprendido: maceta que se mantiene de pie, tierra, cactus gordito y una florecita de 5 pétalos en la coronilla.',
      materials: [
        'Algodón verde salvia, terracota, café oscuro y un poquito de rosado',
        'Ganchillo de 3.0 mm',
        'Ojos de seguridad de 6 mm + hilo negro y rosado para la carita',
        'Relleno siliconado, marcador y aguja lanera',
        'Opcional: un circulito de cartón para la base de la maceta'
      ],
      parts: [
        {
          title: 'Macetita (Color terracota)',
          rounds: [
            { id: 'm1', label: 'V1', es: 'Anillo mágico de 6 pb', us: 'MR of 6 sc', count: 6, color: '#C16E4A' },
            { id: 'm2', label: 'V2', es: '6 aum', us: '6 inc', count: 12, color: '#C16E4A' },
            { id: 'm3', label: 'V3', es: '(1 pb, 1 aum) × 6', us: '(1 sc, 1 inc) × 6', count: 18, color: '#C16E4A' },
            { id: 'm4', label: 'V4', es: '(2 pb, 1 aum) × 6', us: '(2 sc, 1 inc) × 6', count: 24, color: '#C16E4A' },
            { id: 'm5', label: 'V5', es: 'En BLO (solo hebra trasera): 24 pb', us: 'In BLO: 24 sc', count: 24, color: '#C16E4A', note: 'Esta vuelta en BLO hace el quiebre de 90° para que la macetita se sostenga de pie.' },
            { id: 'm6-9', label: 'V6–V9', es: '24 pb (4 vueltas)', us: '24 sc (4 rounds)', count: 24, color: '#C16E4A' },
            { id: 'm10', label: 'V10', es: '(3 pb, 1 aum) × 6', us: '(3 sc, 1 inc) × 6', count: 30, color: '#C16E4A' },
            { id: 'm11', label: 'V11', es: 'En FLO (hebra delantera): 30 pb. Remata con 1 pe y esconde hebra.', us: 'In FLO: 30 sc. Sl st to finish & weave tail.', count: 30, color: '#C16E4A', note: 'Dobla suavemente la V11 hacia afuera para formar el bordecito clásico de maceta.' }
          ]
        },
        {
          title: 'Tierra (Color café oscuro)',
          rounds: [
            { id: 'ti1', label: 'V1–V4', es: 'V1: AM 6 pb (6) · V2: 6 aum (12) · V3: (1 pb, 1 aum)×6 (18) · V4: (2 pb, 1 aum)×6 (24). Remata dejando hebra larga para coser.', us: 'R1: MR 6 sc · R2: 6 inc (12) · R3: (1 sc, inc)×6 (18) · R4: (2 sc, inc)×6 (24). FO with long tail.', count: 24, color: '#593B2C' }
          ]
        },
        {
          title: 'Cuerpo del Cactus (Color verde salvia)',
          rounds: [
            { id: 'ca1', label: 'V1–V4', es: 'V1: AM 6 pb (6) · V2: 6 aum (12) · V3: (1 pb, 1 aum)×6 (18) · V4: (2 pb, 1 aum)×6 (24)', us: 'R1: MR 6 sc · R2: 6 inc (12) · R3: (1 sc, inc)×6 (18) · R4: (2 sc, inc)×6 (24)', count: 24, color: '#8BA87F' },
            { id: 'ca5-11', label: 'V5–V11', es: '24 pb (7 vueltas)', us: '24 sc (7 rounds)', count: 24, color: '#8BA87F', note: 'Coloca los ojitos de 6 mm entre V8 y V9 con 4 puntos entre ellos. Borda sonrisa y mejillas rosadas.' },
            { id: 'ca12', label: 'V12', es: '(2 pb, 1 dism) × 6. Rellena firme y deja hebra larga para coser a la tierra.', us: '(2 sc, 1 inv dec) × 6. Stuff firmly and FO with long tail.', count: 18, color: '#8BA87F', note: 'Tip opcional: antes de coser, puedes pasar 6 hebras verticales verdes de arriba a abajo por fuera del cactus para imitar las costillitas.' }
          ]
        },
        {
          title: 'Florecita de 5 pétalos (Color rosado)',
          rounds: [
            { id: 'fl1', label: 'V1', es: 'En un anillo mágico repite 5 veces: (1 pb, 2 mpa, 1 pb). Jala la colita fuerte para cerrar la flor y haz 1 pe en el primer punto.', us: 'In a MR repeat 5×: (1 sc, 2 hdc, 1 sc). Pull ring tight and sl st to first st.', count: 20, color: '#F2B5BE' }
          ]
        }
      ],
      assembly: [
        'Rellena la macetita con firmeza (si quieres que quede extra estable, recorta un circulito de cartón y ponlo primero en el fondo).',
        'Cose el círculo de tierra café por todo el borde interior de la maceta (justo debajo de la V11).',
        'Cose el cactus centrado encima de la tierra con la hebra verde.',
        'Corona tu cactus cosiendo la florecita rosada arriba del todo. ¡Te quedó hermoso!'
      ]
    }
  ]
};
