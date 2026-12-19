import type { Content } from "../types";

/**
 * Política de Privacidad y Términos de Uso en español (19/12/2026), traducidos de lib/legal.ts: mismas secciones,
 * mismos hechos. Trato de "usted". Las leyes brasileñas conservan su nombre en portugués con una explicación.
 */
export const esLegal: Content["legal"] = {
  overline: "Información legal",
  updated: "Última actualización",
  toc: "En esta página",
  summary: "En resumen",
  related: "Lea también",
  identity: {
    label: "Identificación y contacto",
    name: "Nombre",
    document: "CNPJ (registro fiscal)",
    address: "Dirección",
    phone: "Teléfono y WhatsApp",
    whatsapp: "Escribir por WhatsApp",
    email: "Correo electrónico",
    instagram: "Instagram",
  },
};

export const esPrivacyPage: Content["privacyPage"] = {
  metadata: {
    title: "Política de Privacidad | Casa Praiamar, Acaraú, Brasil",
    description: "Cómo Casa Praiamar trata los datos personales en su sitio web y en la atención por WhatsApp, teléfono e Instagram, conforme a la Ley General de Protección de Datos de Brasil (LGPD).",
    imageAlt: "Tumbona trenzada en el césped frente al mar, con cocoteros y cometas en el cielo",
  },
  title: "Política de Privacidad",
  lead: "Cómo tratamos la información de quienes visitan este sitio y de quienes hablan con nuestro equipo, con transparencia y conforme a la Ley General de Protección de Datos Personales de Brasil (Lei 13.709/2018, LGPD).",
  summary: [
    "El sitio no usa cookies, herramientas de analítica de audiencia ni publicidad.",
    "No vendemos, alquilamos ni cedemos datos personales.",
    "Lo que usted nos envía por WhatsApp, teléfono o Instagram sirve para responderle y organizar su estancia.",
    "Usted puede pedir el acceso, la corrección o la eliminación de sus datos en cualquier momento.",
  ],
  sections: [
    {
      id: "controlador",
      title: "Quién es responsable de sus datos",
      body: [
        "Esta Política de Privacidad explica cómo Casa Praiamar, casa de playa para estancias en la Playa de Arpoeiras, en Acaraú (Ceará, Brasil), trata los datos personales en este sitio, en todos sus idiomas, y en los canales de atención que en él se indican.",
        "A efectos de la LGPD, Casa Praiamar es la responsable del tratamiento de esos datos, es decir, quien decide por qué y cómo se tratan. Sus datos de identificación figuran a continuación.",
      ],
    },
    {
      id: "abrangencia",
      title: "A quién se aplica esta política",
      body: [
        "Se aplica a todas las personas que visitan el sitio y a quienes se comunican con Casa Praiamar por los canales indicados en él: WhatsApp, teléfono e Instagram.",
        "No se aplica a sitios y aplicaciones de terceros que puedan abrirse desde el sitio, como Google Maps, Waze, WhatsApp e Instagram. Esos servicios tienen sus propias políticas, que le recomendamos leer.",
      ],
    },
    {
      id: "dados",
      title: "Qué datos tratamos",
      body: [
        "Tratamos solo lo necesario para que el sitio funcione y para atenderle:",
        {
          items: [
            { term: "Datos de navegación.", text: "Al acceder al sitio, el servidor de alojamiento registra automáticamente información técnica, como la dirección IP, la fecha y la hora del acceso, la página solicitada, el navegador y el sistema operativo." },
            { term: "Búsqueda de ruta en el mapa.", text: "Si usted escribe un punto de partida en el mapa de la ubicación, ese texto y las coordenadas del lugar elegido se envían a nuestro servidor y a un servicio de mapas para calcular el trayecto hasta la casa. No guardamos esa información ni la asociamos a usted." },
            { term: "Datos que usted nos envía.", text: "Cuando habla con nuestro equipo, recibimos lo que usted decide compartir, como su nombre, número de teléfono, nombre de usuario, fechas de interés, número de huéspedes y el contenido de los mensajes." },
            { term: "Datos de la estancia.", text: "Si se acuerda una estancia, podemos pedir los datos necesarios para formalizar la reserva y cumplir obligaciones legales, como el nombre completo y un documento de identidad de los huéspedes." },
          ],
        },
        "El sitio no tiene formularios, registro, área de acceso ni pago en línea. No pedimos datos personales sensibles, como los de salud, religión, origen racial o biometría, y le pedimos que no los envíe.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies y tecnologías similares",
      body: [
        "El sitio no usa cookies, propias ni de terceros, y no guarda información en el almacenamiento de su navegador. Tampoco usa herramientas de analítica de audiencia, píxeles de redes sociales ni anuncios.",
        "Las fuentes, las fotos y los demás archivos los sirve el propio sitio. El único recurso de terceros que se carga durante la navegación es el mapa de la ubicación, explicado en \"Con quién compartimos\".",
        "Si algún día empezamos a usar cookies que no sean estrictamente necesarias, esta política se actualizará antes y pediremos su consentimiento cuando la ley lo exija.",
      ],
    },
    {
      id: "finalidades",
      title: "Para qué usamos los datos y con qué base legal",
      body: [
        "Cada uso tiene una base legal prevista en el artículo 7 de la LGPD:",
        {
          items: [
            { term: "Hacer funcionar el sitio con seguridad:", text: "entregar las páginas, prevenir abusos y ataques y corregir fallos. Bases legales: interés legítimo (art. 7, IX) y cumplimiento de una obligación legal (art. 7, II)." },
            { term: "Calcular la ruta hasta la casa:", text: "responder a la búsqueda que usted mismo hizo en el mapa. Base legal: interés legítimo, en beneficio del propio visitante (art. 7, IX)." },
            { term: "Responder a su mensaje:", text: "resolver dudas, informar fechas y condiciones y preparar una propuesta de estancia. Base legal: procedimientos previos a un contrato, a petición suya (art. 7, V)." },
            { term: "Formalizar y realizar la estancia:", text: "confirmar la reserva, recibir a los huéspedes y prestar los servicios acordados. Bases legales: ejecución de un contrato (art. 7, V) y cumplimiento de una obligación legal o reglamentaria (art. 7, II)." },
            { term: "Conservar registros y defender derechos:", text: "mantener documentos fiscales, contratos y registros de acceso durante los plazos legales y usarlos, si es necesario, en procesos. Bases legales: cumplimiento de una obligación legal (art. 7, II) y ejercicio regular de derechos (art. 7, VI)." },
          ],
        },
        "No usamos sus datos para decisiones automatizadas, elaboración de perfiles ni publicidad. Si algún día queremos enviarle novedades, solo lo haremos con su consentimiento, que podrá retirar en cualquier momento.",
      ],
    },
    {
      id: "compartilhamento",
      title: "Con quién compartimos",
      body: [
        "No vendemos, alquilamos ni cedemos datos personales. Solo pasan por terceros cuando es necesario para las finalidades anteriores, y siempre en la medida mínima necesaria:",
        {
          items: [
            { term: "Alojamiento del sitio:", text: "Vercel Inc., que mantiene los servidores y la red de distribución del sitio y registra los datos de navegación." },
            { term: "Mapa de la ubicación:", text: "OpenFreeMap, que entrega las imágenes del mapa directamente a su navegador y, por eso, recibe su dirección IP; y Geoapify, que calcula la ruta a partir del punto de partida escrito. Geoapify recibe esa solicitud desde nuestro servidor, no desde su navegador." },
            { term: "Canales de atención:", text: "WhatsApp e Instagram, de Meta Platforms, y su operador de telefonía, cuando usted elige comunicarse con nosotros por ellos. El uso de esos servicios se rige por sus propios términos y políticas." },
            { term: "Enlaces externos:", text: "Google Maps, Waze, Instagram y el perfil de la casa en Google solo reciben sus datos cuando usted hace clic en los enlaces y abre esos servicios." },
            { term: "Autoridades:", text: "organismos públicos y el Poder Judicial, cuando exista una obligación legal o una orden judicial, o para defender los derechos de Casa Praiamar." },
          ],
        },
      ],
    },
    {
      id: "transferencia",
      title: "Transferencia internacional",
      body: [
        "Algunos de estos proveedores tienen servidores fuera de Brasil, por ejemplo en Estados Unidos y en la Unión Europea. En esos casos, la transferencia se realiza en los supuestos del artículo 33 de la LGPD, con proveedores que ofrecen garantías de protección de datos compatibles con la ley brasileña.",
      ],
    },
    {
      id: "retencao",
      title: "Durante cuánto tiempo conservamos los datos",
      body: [
        {
          items: [
            { term: "Registros de acceso al sitio:", text: "durante el plazo de la política del proveedor de alojamiento y, cuando la ley lo exija, durante al menos seis meses, según el Marco Civil de Internet de Brasil (Lei 12.965/2014, art. 15)." },
            { term: "Búsqueda de ruta:", text: "Casa Praiamar no la almacena; la solicitud solo sirve para responder a la búsqueda." },
            { term: "Conversaciones de atención:", text: "durante el tiempo necesario para atender su solicitud y acompañar la estancia. Usted puede pedir su eliminación en cualquier momento." },
            { term: "Datos de la estancia y documentos fiscales:", text: "durante los plazos exigidos por la legislación civil, fiscal y de protección del consumidor." },
          ],
        },
        "Una vez vencido el plazo, los datos se eliminan o se anonimizan, salvo cuando la ley permita conservarlos (art. 16 de la LGPD).",
      ],
    },
    {
      id: "seguranca",
      title: "Cómo protegemos los datos",
      body: [
        "El sitio se sirve solo mediante conexión cifrada (HTTPS). Las claves de acceso a servicios externos se guardan en el servidor, fuera del alcance del navegador, y el acceso a los canales de atención está restringido al equipo responsable.",
        "Ningún sistema es totalmente inmune a fallos. Si ocurre un incidente de seguridad que pueda suponer un riesgo o un daño relevante para los titulares, lo comunicaremos a las personas afectadas y a la Autoridad Nacional de Protección de Datos de Brasil (ANPD), como establece el artículo 48 de la LGPD.",
      ],
    },
    {
      id: "direitos",
      title: "Sus derechos",
      body: [
        "La LGPD (art. 18) le garantiza, en cualquier momento y sin costo:",
        {
          items: [
            "la confirmación de que tratamos sus datos y el acceso a ellos;",
            "la corrección de datos incompletos, inexactos o desactualizados;",
            "la anonimización, el bloqueo o la eliminación de datos innecesarios, excesivos o tratados en contra de la ley;",
            "la portabilidad de los datos a otro proveedor, previa solicitud expresa;",
            "la eliminación de los datos tratados con su consentimiento;",
            "información sobre con quién compartimos sus datos;",
            "información sobre la posibilidad de no dar su consentimiento y sus consecuencias;",
            "la revocación del consentimiento;",
            "la oposición a un tratamiento realizado en contra de la ley;",
            "la revisión de decisiones tomadas únicamente por medios automatizados (no las usamos, pero el derecho sigue siendo suyo);",
            "presentar una reclamación ante la Autoridad Nacional de Protección de Datos (ANPD).",
          ],
        },
        "Si usted vive fuera de Brasil, también atendemos solicitudes basadas en las leyes de protección de datos de su país, como el Reglamento General de Protección de Datos de la Unión Europea (RGPD), en la medida en que sean aplicables.",
      ],
    },
    {
      id: "exercer",
      title: "Cómo ejercer sus derechos",
      body: [
        "Envíe su solicitud por los canales indicados en \"Contacto\". Para protegerle, podemos pedirle información que confirme su identidad antes de atenderla.",
        "Respondemos de inmediato, de forma simplificada, siempre que sea posible. Si usted pide una declaración completa, se la enviaremos en un plazo de 15 días, como prevé el artículo 19 de la LGPD. Si no podemos atender su solicitud, le explicaremos el motivo.",
        "También puede presentar una reclamación ante la ANPD en el sitio gov.br/anpd.",
      ],
    },
    {
      id: "menores",
      title: "Niños y adolescentes",
      body: [
        "El sitio está dirigido a adultos, y las consultas y reservas deben hacerlas mayores de 18 años. Los datos de niños y adolescentes que se alojen con sus responsables solo se tratarán cuando sean necesarios para la estancia o los exija la ley, siempre en su interés superior, como establece el artículo 14 de la LGPD.",
      ],
    },
    {
      id: "alteracoes",
      title: "Cambios en esta política",
      body: [
        "Esta política puede actualizarse para reflejar cambios en el sitio, en los servicios o en la legislación. La fecha de la última actualización figura siempre en la parte superior de esta página, y los cambios relevantes se destacarán en el sitio.",
      ],
    },
    {
      id: "contato",
      title: "Contacto",
      body: [
        "Las dudas, solicitudes y reclamaciones sobre privacidad y protección de datos pueden enviarse a Casa Praiamar por los canales siguientes, que son también el canal de comunicación con los titulares previsto en el artículo 41 de la LGPD.",
      ],
    },
  ],
  related: { label: "Términos de Uso", href: "/termos-de-uso" },
};

export const esTermsPage: Content["termsPage"] = {
  metadata: {
    title: "Términos de Uso | Casa Praiamar, Acaraú, Brasil",
    description: "Condiciones de uso del sitio de Casa Praiamar, en la Playa de Arpoeiras, Acaraú (Ceará): consulta de estancia, canales oficiales, propiedad intelectual, responsabilidades y ley aplicable.",
    imageAlt: "Tumbonas en el césped frente a la fachada de Casa Praiamar",
  },
  title: "Términos de Uso",
  lead: "Las reglas para usar este sitio y la información publicada en él. Al navegar, usted declara que ha leído y acepta estos términos.",
  summary: [
    "El sitio presenta Casa Praiamar y no hace reservas: cada estancia se acuerda directamente con nuestro equipo.",
    "Fechas, tarifas y condiciones solo son válidas una vez confirmadas por escrito por nuestro equipo.",
    "Los textos, las fotos y la marca pertenecen a Casa Praiamar y no pueden usarse sin autorización.",
    "Sus derechos como consumidor siguen plenamente garantizados.",
  ],
  sections: [
    {
      id: "aceitacao",
      title: "Aceptación de los términos",
      body: [
        "Estos Términos de Uso regulan el acceso y el uso del sitio de Casa Praiamar, en todos sus idiomas. Al acceder al sitio o usarlo, usted acepta estos términos y la Política de Privacidad, que forma parte de ellos. Si no está de acuerdo, no utilice el sitio.",
        "La responsable del sitio es Casa Praiamar, identificada en \"Contacto\", al final de esta página.",
      ],
    },
    {
      id: "site",
      title: "Qué es el sitio",
      body: [
        "El sitio presenta Casa Praiamar, casa de playa para estancias de grupos en la Playa de Arpoeiras, en Acaraú (Ceará, Brasil). Reúne información sobre la casa, las suites, los espacios y la ubicación, y ofrece accesos directos para hablar con nuestro equipo.",
        "El sitio no es una plataforma de reservas: no muestra disponibilidad, no calcula precios, no recibe pagos y no confirma estancias.",
      ],
    },
    {
      id: "estadia",
      title: "Consulta y reserva de estancia",
      body: [
        {
          items: [
            "Los botones de reserva abren una conversación con nuestro equipo por WhatsApp. Enviar un mensaje es una consulta y no garantiza fechas ni condiciones.",
            "La disponibilidad, las tarifas, las formas de pago, las normas de la casa, los horarios de entrada y salida y las condiciones de cancelación las informa nuestro equipo y solo son válidas una vez confirmadas por escrito, en la conversación o en un contrato propio.",
            "Si la información del sitio difiere de las condiciones confirmadas para su estancia, prevalecen las condiciones confirmadas.",
            "La capacidad máxima de la casa es de 24 huéspedes, en 6 suites.",
            "Los alimentos, las bebidas y los artículos de higiene personal no están incluidos en la estancia.",
          ],
        },
      ],
    },
    {
      id: "canais",
      title: "Canales oficiales y prevención de fraudes",
      body: [
        "Casa Praiamar solo acuerda estancias por los canales oficiales indicados en este sitio: el teléfono y WhatsApp, el perfil de Instagram y la dirección casapraiamar.com.br.",
        "Desconfíe de ofertas hechas desde otros números, perfiles, anuncios o sitios que usen el nombre de la casa. En caso de duda, confirme con nuestro equipo por los canales oficiales antes de realizar cualquier pago. Casa Praiamar no responde por negociaciones hechas fuera de esos canales.",
      ],
    },
    {
      id: "informacoes",
      title: "Información, fotos y funcionamiento del sitio",
      body: [
        "Trabajamos para mantener la información correcta y actualizada. Las fotos son de la propia casa y muestran los espacios tal como son, pero la decoración, los muebles, la vegetación y las condiciones del mar y del tiempo pueden variar con el tiempo y las estaciones.",
        "Las distancias, rutas y tiempos de viaje que muestra el mapa son estimaciones de servicios de terceros y pueden no reflejar el estado real de las carreteras.",
        "El sitio puede quedar fuera de servicio por mantenimiento, fallos técnicos o motivos ajenos a nuestra voluntad, y su contenido puede cambiar en cualquier momento.",
      ],
    },
    {
      id: "uso",
      title: "Uso permitido y conductas prohibidas",
      body: [
        "Usted puede navegar, leer y compartir los enlaces del sitio libremente, para uso personal. No está permitido:",
        {
          items: [
            "usar el sitio con fines ilegales o fraudulentos, o que vulneren derechos de terceros;",
            "intentar acceder a áreas restringidas, a los servidores o a las claves de servicios del sitio, o perjudicar su funcionamiento, incluso con programas maliciosos, ataques o un exceso de accesos automatizados;",
            "hacerse pasar por Casa Praiamar o por su equipo, o usar el nombre, la marca o las fotos de la casa para ofrecer alojamiento, vender paquetes o cobrar pagos;",
            "copiar, reproducir o redistribuir el contenido del sitio con fines comerciales, como en anuncios en otras plataformas de alojamiento, sin autorización por escrito.",
          ],
        },
      ],
    },
    {
      id: "propriedade",
      title: "Propiedad intelectual",
      body: [
        "El nombre y la marca Casa Praiamar, el logotipo, el símbolo, los textos, las fotografías, el diseño gráfico y la organización del sitio pertenecen a Casa Praiamar o se usan con autorización de sus titulares, y están protegidos por la legislación brasileña de derechos de autor (Lei 9.610/1998) y de propiedad industrial (Lei 9.279/1996).",
        "Estos términos no le transfieren ni le otorgan licencia sobre esos derechos. Para usar cualquier contenido del sitio, pida autorización por los canales indicados en \"Contacto\". Las citas breves, con crédito y enlace a la página de origen, son bienvenidas.",
        "Los nombres y marcas de terceros mencionados en el sitio, como WhatsApp, Instagram, Google Maps y Waze, pertenecen a sus titulares.",
      ],
    },
    {
      id: "terceiros",
      title: "Enlaces y servicios de terceros",
      body: [
        "El sitio incluye enlaces y recursos de servicios de terceros, como WhatsApp, Instagram, Google Maps, Waze, el perfil de la casa en Google y el mapa de la ubicación. Esos servicios tienen sus propios términos y políticas, y Casa Praiamar no controla ni responde por su contenido, su disponibilidad ni la forma en que tratan los datos.",
      ],
    },
    {
      id: "responsabilidade",
      title: "Limitación de responsabilidad",
      body: [
        "En la medida en que lo permita la ley, Casa Praiamar no responde por:",
        {
          items: [
            "interrupciones, lentitud o errores del sitio causados por fallos técnicos, mantenimiento, proveedores de internet o hechos fuera de nuestro control;",
            "daños causados por programas maliciosos obtenidos en sitios de terceros a los que se acceda desde el sitio;",
            "decisiones tomadas solo con base en la información del sitio, sin la confirmación de nuestro equipo;",
            "ofertas, cobros o contenidos de personas, perfiles o sitios que usen indebidamente el nombre de Casa Praiamar.",
          ],
        },
        "Nada de lo dispuesto en estos términos limita los derechos que el Código de Defensa del Consumidor de Brasil (Lei 8.078/1990) garantiza al consumidor, ni excluye la responsabilidad de Casa Praiamar en los casos en que la ley no permite limitarla.",
      ],
    },
    {
      id: "privacidade",
      title: "Privacidad",
      body: [
        "El tratamiento de datos personales en el sitio y en la atención está descrito en la Política de Privacidad, que forma parte de estos términos.",
      ],
    },
    {
      id: "alteracoes",
      title: "Cambios en los términos",
      body: [
        "Podemos actualizar estos términos para reflejar cambios en el sitio, en los servicios o en la legislación. La versión vigente es siempre la publicada en esta página, con la fecha de la última actualización en la parte superior. Seguir usando el sitio después de un cambio significa aceptar la nueva versión.",
        "Las estancias ya confirmadas se rigen por las condiciones acordadas en el momento de la confirmación.",
      ],
    },
    {
      id: "gerais",
      title: "Disposiciones generales",
      body: [
        {
          items: [
            "Si alguna disposición de estos términos se considera inválida, las demás siguen vigentes.",
            "No exigir el cumplimiento de una disposición no significa renunciar a ella.",
            "Estos términos y la Política de Privacidad están disponibles en portugués, inglés, español y francés. Si hay divergencias entre las versiones, prevalece la versión en portugués.",
          ],
        },
      ],
    },
    {
      id: "lei",
      title: "Ley aplicable y jurisdicción",
      body: [
        "Estos términos se rigen por las leyes de la República Federativa de Brasil, en especial el Código de Defensa del Consumidor (Lei 8.078/1990), el Marco Civil de Internet (Lei 12.965/2014) y la Ley General de Protección de Datos (Lei 13.709/2018).",
        "Antes de acudir a la Justicia, le pedimos que hable con nuestro equipo: la mayoría de las cuestiones se resuelven con una conversación. A falta de acuerdo, serán competentes los tribunales de la comarca de Acaraú (Ceará, Brasil), sin perjuicio del derecho del consumidor a demandar ante los tribunales de su domicilio.",
      ],
    },
    {
      id: "contato",
      title: "Contacto",
      body: [
        "Las dudas sobre estos términos pueden enviarse a Casa Praiamar por los canales siguientes.",
      ],
    },
  ],
  related: { label: "Política de Privacidad", href: "/politica-de-privacidade" },
};
