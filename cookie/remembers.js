/*
 * What this record of changes remembers: the one list of everything its pages keep on a visitor's device, by its real
 * name in the browser's storage, and every word on the card the cookie in the corner opens. The pattern and its two
 * rules: my-template patterns/the-cookie/README.md (1.1).
 *
 * These pages load the welcome kit from the entry portal (psanctuarychurch.github.io/arrival/, 1.7) and share its storage, so the
 * items and the answer are the portal's, word for word (its cookie/remembers.js, 13 December 2026). Nothing in this
 * repository touches the browser's storage itself: `writers` is empty, and
 *   python3 -I scripts/check-remembers.py .
 * must still print ok. The card's other languages were written with an AI's help and are not yet read by someone who
 * speaks each as their own, like the kit's own words.
 */
window.REMEMBERS = {
  prefix: "psanctuarychurch-",
  address: "psanctuarychurch.github.io",
  languages: [
    "en",
    "es"
  ],
  base: "en",
  items: [
    {
      key: "psanctuarychurch-arrival",
      shown: false,
      name: "Your light and motion",
      text: "The light, motion and contrast you chose, reading mode and the size of the words, and which of this address's welcomes you have seen, so each page arrives the way you left it."
    },
    {
      key: "psanctuarychurch-arrival:visits",
      shown: false,
      name: "Your last visit",
      text: "When pages here were last opened on this device, and what was new then, so the header can show what is new since."
    },
    {
      key: "psanctuarychurch-arrival:langnote:*",
      store: "session",
      shown: false,
      name: "A note already given",
      text: "That this visit has been told once that a page's own words are not translated yet. Kept in this tab only, until it closes."
    }
  ],
  answer: {
    key: "psanctuarychurch-arrival:remember",
    shown: true,
    name: "Your answer",
    text: "Kept only if you ask this site not to remember: the one word “no”. While it is there, the site keeps nothing else."
  },
  beside: [
    {
      title: "Shared with the entry portal",
      lead: "This record of changes and the entry portal at this address wear the same welcome kit, so the items above are kept by the portal's pages too, and they follow the same answer: asking here is asking there. Their welcomes are kept apart: seeing one never hides the other."
    },
    {
      title: "Other pages at this address",
      lead: "The portal's own card lists the other pages at this address, and what they keep."
    }
  ],
  writers: {},
  loadsFrom: [
    {
      host: "fonts.googleapis.com",
      what: "the stylesheet for the typefaces"
    },
    {
      host: "fonts.gstatic.com",
      what: "the typeface files"
    },
    {
      host: "unpkg.com",
      what: "the icon set (Phosphor)"
    },
    {
      host: "github.com",
      what: "the pictures of the people who made changes"
    },
    {
      host: "avatars.githubusercontent.com",
      what: "the same pictures: GitHub sends the browser here for them"
    },
    {
      host: "img.shields.io",
      what: "the small badges at the top of some write-ups (made by shields.io)"
    }
  ],
  words: {
    label: "What this site remembers",
    title: "What this site remembers",
    lead: "Everything this site keeps is kept on this device, in this browser's own storage, under the names below. There is nothing else.",
    sent: "Only files come from the addresses above. Your browser asks them for the files as it would for any page, so they can see that a page asked. Nothing else is sent: there are no trackers, no analytics and no forms, and no cookies are set. The cookie in the corner is a drawing.",
    ask: "Ask this site not to remember",
    asked: "Done. The site has cleared everything above, and from now on it keeps only your answer. Every visit starts in the site's own light, and its welcome is offered once a visit.",
    standing: "This site has been asked not to remember. It keeps only your answer.",
    undo: "Let this site remember again",
    undone: "The site remembers again: your light and motion as they stand now.",
    signal: "This browser sends the Global Privacy Control signal. The site takes that as the same answer: it has cleared everything above and keeps nothing, not even the answer. Every visit starts in the site's own light, and its welcome is offered once a visit."
  },
  i18n: {
    es: {
      words: {
        label: "Lo que este sitio recuerda",
        title: "Lo que este sitio recuerda",
        lead: "Todo lo que este sitio guarda se guarda en este dispositivo, en el almacenamiento propio de este navegador, con los nombres de abajo. No hay nada más.",
        sent: "De las direcciones de arriba solo llegan archivos. Tu navegador se los pide como lo haría con cualquier página, así que pueden ver que una página los pidió. No se envía nada más: no hay rastreadores, ni analítica, ni formularios, y no se guarda ninguna cookie. La galleta del rincón es un dibujo.",
        ask: "Pedir a este sitio que no recuerde",
        asked: "Hecho. El sitio ha borrado todo lo de arriba y, desde ahora, solo guarda tu respuesta. Cada visita empieza con la luz propia del sitio, y su bienvenida se ofrece una vez por visita.",
        standing: "Se ha pedido a este sitio que no recuerde. Solo guarda tu respuesta.",
        undo: "Dejar que este sitio vuelva a recordar",
        undone: "El sitio vuelve a recordar: tu luz y tu movimiento tal como están ahora.",
        signal: "Este navegador envía la señal Global Privacy Control. El sitio la toma como la misma respuesta: ha borrado todo lo de arriba y no guarda nada, ni siquiera la respuesta. Cada visita empieza con la luz propia del sitio, y su bienvenida se ofrece una vez por visita."
      },
      items: {
        "psanctuarychurch-arrival": {
          name: "Tu luz y tu movimiento",
          text: "La luz, el movimiento y el contraste que elegiste, el modo de lectura y el tamaño de las letras, y cuáles de las bienvenidas de esta dirección ya viste, para que cada página llegue como la dejaste."
        },
        "psanctuarychurch-arrival:visits": {
          name: "Tu última visita",
          text: "Cuándo se abrieron por última vez páginas de aquí en este dispositivo, y qué era nuevo entonces, para que el encabezado muestre lo que es nuevo desde entonces."
        },
        "psanctuarychurch-arrival:langnote:*": {
          name: "Un aviso ya dado",
          text: "Que en esta visita ya se avisó una vez de que el texto propio de una página aún no está traducido. Se guarda solo en esta pestaña, hasta que se cierre."
        },
        "psanctuarychurch-arrival:remember": {
          name: "Tu respuesta",
          text: "Se guarda solo si pides a este sitio que no recuerde: la única palabra “no”. Mientras esté ahí, el sitio no guarda nada más."
        }
      },
      loadsFrom: {
        "fonts.googleapis.com": "la hoja de estilo de las tipografías",
        "fonts.gstatic.com": "los archivos de las tipografías",
        "unpkg.com": "el juego de íconos (Phosphor)",
        "github.com": "las fotos de las personas que hicieron cambios",
        "avatars.githubusercontent.com": "las mismas fotos: GitHub envía al navegador aquí por ellas",
        "img.shields.io": "las pequeñas insignias al principio de algunos escritos (hechas por shields.io)"
      },
      beside: [
        {
          title: "Compartido con el portal de entrada",
          lead: "Este registro de cambios y el portal de entrada de esta dirección usan el mismo kit de bienvenida, así que las páginas del portal también guardan lo de arriba, y siguen la misma respuesta: pedirlo aquí es pedirlo allí. Sus bienvenidas se guardan por separado: ver una nunca oculta la otra."
        },
        {
          title: "Otras páginas de esta dirección",
          lead: "La tarjeta del propio portal enumera las otras páginas de esta dirección y lo que guardan."
        }
      ]
    }
  }
};
