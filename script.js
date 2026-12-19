(function () {
  'use strict';

  var ACCENT = '#2F6BFF';
  var lang = 'es';

  // Webhooks publicos de n8n (no llevan secretos; la proteccion es validacion en servidor + CORS + campo trampa).
  var WEBHOOKS = {
    recursos: 'https://n8n.neiro.agency/webhook/web-recursos-gratuitos',
    llamada: 'https://n8n.neiro.agency/webhook/web-solicitud-llamada'
  };
  var REQUEST_TIMEOUT_MS = 15000;

  var GUIAS = [
    { id: 'c01', tag: 'claude', title: 'Prompt estructurado: cómo le hablo a Claude', titleEn: 'Structured prompting: how I talk to Claude', desc: 'Los tres bloques (rol, objetivo y resultado) para que Claude rinda de verdad.', descEn: 'The three blocks (role, goal and result) to get real performance out of Claude.' },
    { id: 'c02', tag: 'claude', title: 'CLAUDE.md: el contexto ya masticado', titleEn: 'CLAUDE.md: ready-made context', desc: 'Explicale tu trabajo una sola vez y Claude lo recuerda en cada sesión.', descEn: 'Explain your work once and Claude remembers it in every session.' },
    { id: 'c03', tag: 'claude', title: 'Proyectos: por qué dejé los chats sueltos', titleEn: 'Projects: why I stopped using loose chats', desc: 'Un espacio con instrucciones, archivos y memoria propios para cada trabajo.', descEn: 'A space with its own instructions, files and memory for each job.' },
    { id: 'c04', tag: 'claude', title: 'Skills: las que vienen y las que armás vos', titleEn: 'Skills: built-in ones and the ones you build', desc: 'Manuales de buenas prácticas para que Claude no improvise.', descEn: 'Best-practice manuals so Claude doesn\'t improvise.' },
    { id: 'c05', tag: 'claude', title: 'Comandos de Claude Code que sí valen la pena', titleEn: 'Claude Code commands worth mastering', desc: 'Los comandos con / importantes, agrupados por momento de trabajo.', descEn: 'The commands that matter, grouped by when you use them.' },
    { id: 'c06', tag: 'claude', title: 'Artefactos: de una conversación a una app', titleEn: 'Artifacts: from a conversation to an app', desc: 'Diseños, documentos y mini-apps que Claude arma para que los uses.', descEn: 'Designs, documents and mini-apps that Claude builds for you to use.' },
    { id: 'c07', tag: 'claude', title: 'MarkItDown: que Claude lea cualquier documento', titleEn: 'MarkItDown: let Claude read any document', desc: 'Convertí PDF, Word, Excel o PowerPoint para que Claude los lea bien.', descEn: 'Convert PDF, Word, Excel or PowerPoint so Claude reads them properly.' },
    { id: 'c08', tag: 'claude', title: 'Perplexity y Tavily: información real y con fuentes', titleEn: 'Perplexity and Tavily: real, sourced information', desc: 'Búsqueda web en vivo, con datos actuales y fuentes citadas.', descEn: 'Live web search with current data and cited sources.' },
    { id: 'c09', tag: 'claude', title: 'Controlar Claude desde el celular', titleEn: 'Control Claude from your phone', desc: 'Tres formas de dejar a Claude trabajando y seguirlo desde el celular.', descEn: 'Three ways to leave Claude working and follow along from your phone.' },
    { id: 'c10', tag: 'claude', title: 'Codex Plugin: revisión de código dentro de Claude Code', titleEn: 'Codex Plugin: code review inside Claude Code', desc: 'Un segundo modelo revisa el trabajo del primero, sin gastar de más.', descEn: 'A second model reviews the first one\'s work without burning your quota.' },
    { id: 'c11', tag: 'claude', title: 'Plugin Small Business: instalalo y usá sus 44 skills', titleEn: 'Small Business plugin: install it and use its 44 skills', desc: '44 skills para dueños de pyme: finanzas, ventas, marketing y más.', descEn: '44 skills for small-business owners: finance, sales, marketing and more.' },
    { id: 'c12', tag: 'claude', title: 'Certificaciones de Microsoft con Claude', titleEn: 'Microsoft certifications with Claude', desc: 'Estudiá con la documentación de Microsoft Learn siempre al día.', descEn: 'Study with always up-to-date Microsoft Learn documentation.' },
    { id: 'c13', tag: 'claude', title: 'WhatsApp Business Tools MCP', titleEn: 'WhatsApp Business Tools MCP', desc: 'El servidor oficial de Meta para configurar WhatsApp Business en lenguaje natural.', descEn: 'Meta\'s official server to set up WhatsApp Business in plain language.' },
    { id: 'c14', tag: 'claude', title: 'Apify: leads cualificados con Claude', titleEn: 'Apify: qualified leads with Claude', desc: 'Miles de scrapers listos para armar listas de prospectos por perfil.', descEn: 'Thousands of ready-made scrapers to build prospect lists by profile.' },
    { id: 'c15', tag: 'claude', title: 'Scrapling + Claude: tus propios leads', titleEn: 'Scrapling + Claude: your own leads', desc: 'Generá leads calificados a demanda, sin comprar bases viejas.', descEn: 'Generate qualified leads on demand, without buying stale lists.' },
    { id: 'c16', tag: 'claude', title: 'Edito mis videos con IA: Remotion + Claude Code', titleEn: 'I edit my videos with AI: Remotion + Claude Code', desc: 'Editá el video que ya grabaste, hablándole a Claude.', descEn: 'Edit the video you already recorded just by talking to Claude.' },
    { id: 'c17', tag: 'claude', title: 'Claude en Chrome: que la IA navegue la web por vos', titleEn: 'Claude in Chrome: let AI browse the web for you', desc: 'Una extensión que lee, hace clic y navega páginas en tu navegador mientras hacés otra cosa.', descEn: 'An extension that reads, clicks and browses pages in your browser while you do something else.' },
    { id: 'c18', tag: 'claude', title: 'Claude Design: de la idea a la web, la presentación o el código', titleEn: 'Claude Design: from idea to website, presentation or code', desc: 'Creá diseños, prototipos, presentaciones y páginas web hablando con Claude, y pasalos a código.', descEn: 'Create designs, prototypes, presentations and web pages by talking to Claude, then hand them off to code.' },
    { id: 'c19', tag: 'claude', title: 'Claude y Google Workspace: hojas, documentos y presentaciones', titleEn: 'Claude and Google Workspace: sheets, docs and slides', desc: 'Usá Claude dentro de Sheets, Docs y Slides: fórmulas, redacción y presentaciones sobre tus archivos reales.', descEn: 'Use Claude inside Sheets, Docs and Slides: formulas, writing and presentations on your real files.' },
    { id: 'c20', tag: 'claude', title: 'Agent Reach: que Claude lea Instagram, YouTube y LinkedIn', titleEn: 'Agent Reach: let Claude read Instagram, YouTube and LinkedIn', desc: 'Dale a Claude acceso a posts, subtítulos y perfiles con una herramienta abierta, y conocé los riesgos reales.', descEn: 'Give Claude access to posts, video captions and profiles with an open-source tool, and learn the real risks.' },
    { id: 'c21', tag: 'claude', title: 'Find Skills: que Claude busque la skill correcta', titleEn: 'Find Skills: let Claude find the right skill', desc: 'Antes de una tarea importante, Claude revisa si ya existe una skill mejor. Cómo instalarla y saber si es confiable.', descEn: 'Before an important task, Claude checks whether a better skill already exists. How to install it and tell if it is trustworthy.' },
    { id: 'c22', tag: 'claude', title: 'Security Audit: que Claude revise la seguridad de tu web', titleEn: 'Security Audit: let Claude review the security of your projects', desc: 'Una página que funciona no es una página segura: pedile a Claude una revisión con evidencia y prioridades.', descEn: 'A page that works is not a secure page: ask Claude for a review with evidence and priorities.' },
    { id: 'c23', tag: 'claude', title: 'Word, Excel, PowerPoint y PDF: que Claude los cree por vos', titleEn: 'Word, Excel, PowerPoint and PDF: let Claude create them for you', desc: 'Pedile archivos listos para abrir, analizá tus datos y armá presentaciones, con sus límites y cuidados.', descEn: 'Ask for files ready to open, analyze your data and build presentations, including the limits and precautions.' },
    { id: 'c24', tag: 'claude', title: 'Opus, Sonnet o Haiku 5.5: elegí el modelo correcto', titleEn: 'Opus, Sonnet or Haiku 5.5: pick the right Claude model', desc: 'Los tres modelos lado a lado y cómo elegir según la tarea, para no gastar de más tu límite de uso.', descEn: 'The three models side by side and how to choose by task, so you do not burn through your usage limit.' },
    { id: 'c25', tag: 'claude', title: 'Tareas programadas: que Claude trabaje por vos en la nube', titleEn: 'Scheduled tasks: let Claude handle the repetitive work in the cloud', desc: 'Describí una tarea una sola vez y Claude la ejecuta solo: cada hora, a diario o cada semana.', descEn: 'Describe a task once and Claude runs it on its own: hourly, daily or weekly.' },
    { id: 'c26', tag: 'claude', title: 'ECC: un equipo de revisión y seguridad dentro de Claude Code', titleEn: 'ECC: a review and security team inside Claude Code', desc: 'Un paquete gratuito con agentes, skills y hooks para planear, probar y auditar lo que construís, con sus costos y riesgos.', descEn: 'A free package of agents, skills and hooks to plan, test and audit what you build, including its costs and risks.' },
    { id: 'c27', tag: 'claude', title: 'Videos animados con Claude Code: motion graphics desde código', titleEn: 'Animated videos with Claude Code: motion graphics from code', desc: 'Claude escribe el código del video y otra herramienta lo vuelve MP4: Brag, Hyperframes y Remotion, paso a paso.', descEn: 'Claude writes the video code and another tool turns it into MP4: Brag, Hyperframes and Remotion, step by step.' },
    { id: 'c28', tag: 'claude', title: 'Skills para diseñar páginas web con Claude: las más usadas', titleEn: 'Skills to design web pages with Claude: the most used ones', desc: 'Las skills de diseño web más instaladas, cómo instalarlas, el orden de uso y los cuidados de seguridad.', descEn: 'The most installed web design skills, how to install them, the order to use them and the security precautions.' },
    { id: 'c29', tag: 'claude', title: 'Ingeniería inversa con IA: qué es REA y qué riesgos tiene', titleEn: 'Reverse engineering with AI: what REA is and what risks it has', desc: 'Conectá a tu agente con herramientas para inspeccionar apps sin su código, y conocé los riesgos técnicos y legales.', descEn: 'Connect your agent to tools that inspect apps without their source code, and learn the technical and legal risks.' },
    { id: 'c30', tag: 'claude', title: 'MiroFish: simular cómo reaccionaría la gente y qué tan útil es para probar webs', titleEn: 'MiroFish: simulate how people would react and how useful it is to test websites', desc: 'Un mundo paralelo de agentes de IA que opinan sobre tu tema: cómo funciona, qué necesita y hasta dónde sirve para probar landings.', descEn: 'A parallel world of AI agents that react to your topic: how it works, what it needs and how far it helps to test landing pages.' },
    { id: 'c31', tag: 'claude', title: 'Mods de Claude Code: qué son, cómo instalarlos y para qué sirven', titleEn: 'Claude Code mods: what they are, how to install them and what they are for', desc: 'Plugins hechos de código que corren dentro de Claude Code: paneles, barras y reacciones a lo que hace. Instalación, creación y cuidados.', descEn: 'Code-based plugins that run inside Claude Code: panels, bars and reactions to what it does. Installation, creation and precautions.' },
    { id: 'c32', tag: 'claude', title: 'agent-desktop: que Claude vea y maneje las apps de tu computadora', titleEn: 'agent-desktop: let Claude see and operate the apps on your computer', desc: 'Una CLI de Vercel Labs que lee el árbol de accesibilidad de tus apps y las maneja sin capturas de pantalla. Instalación, permisos y riesgos.', descEn: 'A Vercel Labs CLI that reads the accessibility tree of your apps and operates them without screenshots. Installation, permissions and risks.' },
    { id: 'c33', tag: 'claude', title: 'SAP con Claude (MCP): qué se puede hacer hoy con los datos de tu empresa', titleEn: 'SAP with Claude (MCP): what you can do today with your company data', desc: 'Qué ofrece SAP hoy para conectar Claude vía MCP, qué requiere cada producto y cómo probarlo con consultas de solo lectura.', descEn: 'What SAP offers today to connect Claude via MCP, what each product requires and how to test it with read-only queries.' },
    { id: 'c34', tag: 'claude', title: 'Hostinger + Claude: tu sitio, tu dominio y tu presencia online con lenguaje normal', titleEn: 'Hostinger + Claude: your site, your domain and your online presence in plain language', desc: 'El conector oficial de Hostinger: revisar dominios, publicar un sitio, tocar el DNS y gestionar suscripciones. Qué sirve, cómo conectarlo y riesgos.', descEn: 'The official Hostinger connector: check domains, publish a site, edit DNS and manage subscriptions. What it is for, how to connect it and risks.' },
    { id: 'c35', tag: 'claude', title: 'Meta Ads MCP: maneja tus anuncios de Meta desde Claude', titleEn: 'Meta Ads MCP: manage your Meta ads from Claude', desc: 'El conector oficial de Meta para Ads: leer reportes y revisar campañas, y qué acciones cambian dinero real. Condiciones, prompts de prueba y riesgos.', descEn: 'The official Meta Ads connector: read reports and review campaigns, and which actions change real money. Conditions, test prompts and risks.' },
    { id: 'c36', tag: 'claude', title: 'WhatsApp Business MCP oficial de Meta: usa WhatsApp Business desde Claude', titleEn: 'Meta official WhatsApp Business MCP: use WhatsApp Business from Claude', desc: 'El servidor MCP oficial de Meta para la API de WhatsApp Business: qué hace, en qué se diferencia del proyecto comunitario y cómo empezar con cuidado.', descEn: 'Meta official MCP server for the WhatsApp Business API: what it does, how it differs from the community project and how to start carefully.' },
    { id: 'c37', tag: 'claude', title: '/goal: decile a Claude qué querés lograr y que siga hasta conseguirlo', titleEn: '/goal: tell Claude what you want to achieve and let it keep going until it does', desc: 'Cómo fijar una meta que se pueda comprobar, probarlo con casos de negocio y ponerle un límite para que no gaste de más.', descEn: 'How to set a goal that can be verified, try it on business cases and cap it so it does not overspend.' },
    { id: 'c38', tag: 'claude', title: 'Claude SEO: que Claude revise por qué tu web no sale en Google', titleEn: 'Claude SEO: let Claude check why your website does not show up on Google', desc: 'Un plugin gratuito que audita tu página y te dice qué arreglar primero: parte técnica, contenido, negocio local y búsqueda con IA.', descEn: 'A free plugin that audits your site and tells you what to fix first: technical, content, local business and AI search.' },
    { id: 'c39', tag: 'claude', title: 'Claude Apps: tu propia app para el negocio, sin programar', titleEn: 'Claude Apps: your own business app, no coding', desc: 'Lo que Claude te arma ahora se instala en Mac o Windows: cómo hacerlo, con cuatro ejemplos para copiar.', descEn: 'What Claude builds for you can now be installed on Mac or Windows: how to do it, with four examples to copy.' },
    { id: 'c40', tag: 'claude', title: 'Widgets con Claude: tu mini app en la pantalla del celular', titleEn: 'Claude widgets: your own mini app on your phone screen', desc: 'Le contás a Claude qué querés ver y te arma el widget; cómo instalarlo en iPhone y Android, con ejemplos para copiar.', descEn: 'Tell Claude what you want to see and it builds the widget; how to install it on iPhone and Android, with examples to copy.' },
    { id: 'c41', tag: 'claude', title: 'Skydive: que ChatGPT use tu compu por vos', titleEn: 'Skydive: let ChatGPT use your computer for you', desc: 'Le decís a tu Mac lo que querés hacer y ChatGPT mueve el mouse, hace clic y escribe en tus apps mientras vos mirás.', descEn: 'Tell your Mac what you want and ChatGPT moves the mouse, clicks and types in your apps while you watch.' },
    { id: 'c42', tag: 'claude', title: 'Voz: hablale a Claude Code en vez de escribirle', titleEn: 'Voice: talk to Claude Code instead of typing', desc: 'Dictado o llamada de voz: cuándo usar cada una, cómo activarlas y ocho frases para decirle tal cual.', descEn: 'Dictation or voice call: when to use each, how to turn them on and eight example requests to say as they are.' },
    { id: 'c43', tag: 'claude', title: 'Orca: varios agentes de IA a la vez sin pisarse', titleEn: 'Orca: several AI agents at once without clashing', desc: 'Qué es, cómo instalarlo y cómo poner a Claude Code, Codex y otros a trabajar en paralelo, cada uno en su copia del proyecto.', descEn: 'What it is, how to install it and how to run Claude Code, Codex and others in parallel, each on its own copy of the project.' },
    { id: 'n01', tag: 'negocio', title: 'Contenido en video para tu negocio, sin cámara', titleEn: 'Video content for your business, no camera', desc: 'Guion, voz y video para Shorts y Reels sin que nadie grabe.', descEn: 'Script, voice and video for Shorts and Reels without anyone filming.' },
    { id: 'n02', tag: 'negocio', title: 'Anuncios con avatares de IA', titleEn: 'Ads with AI avatars', desc: 'Tu avatar en HeyGen y anuncios testimoniales, sin actores ni grabación.', descEn: 'Your HeyGen avatar and testimonial ads, no actors or shoot needed.' },
    { id: 'n03', tag: 'negocio', title: 'Tu propio MCP, conectado a tu negocio', titleEn: 'Your own MCP, connected to your business', desc: 'La ruta técnica para que Claude trabaje con tus sistemas, con permisos mínimos.', descEn: 'The technical route for Claude to work with your systems, with minimal permissions.' },
    { id: 'n04', tag: 'negocio', title: 'Video con IA: Higgsfield y similares', titleEn: 'AI video: Higgsfield and similar tools', desc: 'Video para anuncios y demos con Higgsfield, Runway o Kling, sin equipo.', descEn: 'Video for ads and demos with Higgsfield, Runway or Kling, no crew needed.' },
    { id: 'n05', tag: 'negocio', title: 'Small Business: instalación y uso seguro', titleEn: 'Small Business: installation and safe use', desc: 'Cómo instalarlo, qué cubre y cómo usarlo de forma segura.', descEn: 'How to install it, what it covers and how to use it safely.' },
    { id: 'n06', tag: 'negocio', title: 'Enterate antes que tu cliente: monitor de caídas', titleEn: 'Find out before your customer does: uptime monitor', desc: 'Un monitor gratuito que te avisa por correo si tu página, tienda, automatizaciones o servidor dejan de responder.', descEn: 'A free monitor that emails you when your website, store, automations or server stop responding.' },
    { id: 'n07', tag: 'negocio', title: 'La alternativa a ManyChat que no cobra por contacto', titleEn: 'The ManyChat alternative with no per-contact fee', desc: 'Respondé por mensaje a quien comenta tu reel, con una herramienta de código abierto en tu propia cuenta.', descEn: 'Send a DM to anyone who comments on your reel, with an open source tool in your own account.' },
    { id: 'a01', tag: 'cero', title: 'Cómo empezar: lo que nadie te cuenta antes de automatizar', titleEn: 'How to start: what nobody tells you before automating', desc: 'La mentalidad antes que las herramientas: empezar aunque no esté todo claro y perderle el miedo al primer paso.', descEn: 'Mindset before tools: start even if nothing is clear yet and lose the fear of the first step.' },
    { id: 'a02', tag: 'cero', title: 'Infraestructura: dónde vive tu automatización', titleEn: 'Infrastructure: where your automation lives', desc: 'Qué es un VPS, el acceso seguro, el dominio con HTTPS, y cómo se organiza todo con Docker y Coolify.', descEn: 'What a VPS is, secure access, a domain with HTTPS, and how Docker and Coolify tie it together.' },
    { id: 'a03', tag: 'cero', title: 'n8n, Zapier o Make: qué son y en qué se diferencian', titleEn: 'n8n, Zapier or Make: what they are and how they differ', desc: 'Las tres plataformas comparadas, y cómo cambia n8n en la nube o en un servidor propio.', descEn: 'The three platforms compared, and how n8n changes in the cloud or on your own server.' },
    { id: 'a04', tag: 'cero', title: 'Las piezas que rodean tu automatización', titleEn: 'The pieces around your automation', desc: 'Bases de datos, memoria, bases vectoriales, canales de mensajería y modelos de IA: qué hace cada una.', descEn: 'Databases, memory, vector stores, messaging channels and AI models: what each one does.' },
    { id: 'a05', tag: 'cero', title: 'Conceptos base: APIs, webhooks, RAG y agentes', titleEn: 'Core concepts: APIs, webhooks, RAG and agents', desc: 'El vocabulario para entender cómo se conectan las piezas, y qué riesgo trae cada concepto.', descEn: 'The vocabulary to understand how the pieces connect, and the risk each concept brings.' },
    { id: 'a06', tag: 'cero', title: 'Qué se puede automatizar en tu negocio', titleEn: 'What you can automate in your business', desc: 'Un recorrido por las áreas donde la automatización con IA aporta más, con ejemplos y riesgos.', descEn: 'A tour of the areas where AI automation helps most, with examples and risks.' },
    { id: 'a07', tag: 'cero', title: 'Seguridad, privacidad y propiedad de los datos', titleEn: 'Security, privacy and data ownership', desc: 'Qué datos toca una automatización, quién es dueño de qué y qué hacer si algo sale mal.', descEn: 'What data an automation touches, who owns what and what to do if something goes wrong.' },
    { id: 'a08', tag: 'cero', title: 'Cómo se ejecuta un proyecto de automatización: guía para dueños de negocio', titleEn: 'How an automation project is run: a guide for business owners', desc: 'Si vas a encargar una automatización: qué preguntarte primero, qué tener listo, cómo saber si funcionó y qué señales de alerta mirar.', descEn: 'If you are about to commission an automation: what to ask yourself first, what to have ready, how to tell it worked and which warning signs to watch.' },
    { id: 'a09', tag: 'cero', title: 'Glosario de automatización con IA', titleEn: 'AI automation glossary', desc: 'Los términos de la serie explicados en una línea y en orden alfabético.', descEn: 'The series\' terms explained in one line, in alphabetical order.' },
  ];

  var STRINGS = {
    es: {
      pickToSelect: 'Quiero recibirla →',
      selected: 'Seleccionada ✓',
      pickedTitle: function (n) { return n === 1 ? '1 guía seleccionada' : n + ' guías seleccionadas'; },
      downloadLabel: function (n) { return n === 1 ? 'Descargar 1 guía' : 'Descargar ' + n + ' guías'; },
      nameRequired: 'Ingresá tu nombre.',
      emailRequired: 'Ingresá tu correo.',
      emailInvalid: 'Ese correo no parece válido.',
      companyRequired: 'Elegí una opción.',
      phoneRequired: 'Ingresá tu número de teléfono.',
      phoneInvalid: function (code, expected, got) { return 'Para ' + code + ' se esperan ' + expected + ' (tenés ' + got + ').'; },
      digitsWord: function (a, b) { return a === b ? a + ' dígitos' : 'entre ' + a + ' y ' + b + ' dígitos'; },
      sending: 'Enviando…',
      modalClose: 'Cerrar',
      modalOk: 'Entendido',
      guiasOkTitle: 'Listo, revisá tu correo.',
      guiasOkText: 'Te enviaremos a tu correo las guías que elegiste. Si no lo ves en la bandeja principal, revisá la carpeta de spam.',
      contactOkTitle: 'Mensaje recibido',
      contactOkText: 'Gracias. Te contactamos pronto para coordinar la llamada.',
      errorTitle: 'Ha ocurrido un problema',
      errorText: 'En breve lo solucionaremos.'
    },
    en: {
      pickToSelect: 'Send it to me →',
      selected: 'Selected ✓',
      pickedTitle: function (n) { return n === 1 ? '1 guide selected' : n + ' guides selected'; },
      downloadLabel: function (n) { return n === 1 ? 'Download 1 guide' : 'Download ' + n + ' guides'; },
      nameRequired: 'Enter your name.',
      emailRequired: 'Enter your email.',
      emailInvalid: "That email doesn't look valid.",
      companyRequired: 'Choose an option.',
      phoneRequired: 'Enter your phone number.',
      phoneInvalid: function (code, expected, got) { return 'For ' + code + ' we expect ' + expected + ' (you entered ' + got + ').'; },
      digitsWord: function (a, b) { return a === b ? a + ' digits' : 'between ' + a + ' and ' + b + ' digits'; },
      sending: 'Sending…',
      modalClose: 'Close',
      modalOk: 'Got it',
      guiasOkTitle: 'Done, check your email.',
      guiasOkText: "We'll send the guides you picked to your email. If you don't see it in your main inbox, check your spam folder.",
      contactOkTitle: 'Message received',
      contactOkText: "Thanks. We'll be in touch soon to schedule the call.",
      errorTitle: 'A problem occurred',
      errorText: "We'll fix it shortly."
    }
  };

  function t() { return STRINGS[lang]; }

  var picked = {};
  // Webs de ejemplo (webs.html). Cuando una demo esté publicada: estado "disponible", su url (https) y su imagen (captura).
  // Mientras tanto la tarjeta dice "En proceso" y no enlaza a nada.
  var DEMOS = [
    { rubro: { es: 'Escuela de manejo', en: 'Driving school' }, nombre: 'Ruta Clara', estado: 'disponible', url: 'https://ruta-clara-demo.vercel.app', imagen: 'img/demos/ruta-clara.jpg?v=20261219c', video: 'img/demos/video/ruta-clara.mp4?v=20261219c',
      tipo: { es: 'Escuela de manejo', en: 'Driving school' },
      desc: { es: 'Web para escuelas de manejo: mostrá tus precios y tus instructores desde el primer clic y recibí alumnos que ya saben qué van a pagar.', en: 'Website for driving schools: show your prices and instructors from the first click and get students who already know what they will pay.' } },
    { rubro: { es: 'Estética', en: 'Beauty & aesthetics' }, nombre: 'Lumbre Estética', estado: 'disponible', url: 'https://lumbre-estetica-demo.vercel.app', imagen: 'img/demos/estetica.jpg?v=20261219c', video: 'img/demos/video/estetica.mp4?v=20261219c',
      tipo: { es: 'Centro de estética facial', en: 'Facial aesthetics center' },
      desc: { es: 'Web para centros de estética: una carta de tratamientos con precio y duración que convierte visitas en citas por WhatsApp.', en: 'Website for aesthetics centers: a treatment menu with price and duration that turns visitors into WhatsApp appointments.' } },
    { rubro: { es: 'Salón de belleza', en: 'Hair salon' }, nombre: 'Malva Studio', estado: 'disponible', url: 'https://malva-salon-demo.vercel.app', imagen: 'img/demos/salon.jpg?v=20261219c', video: 'img/demos/video/salon.mp4?v=20261219c',
      tipo: { es: 'Salón de belleza', en: 'Hair salon' },
      desc: { es: 'Web para salones de belleza: todos tus servicios (color, cortes, uñas, cejas y maquillaje) en un solo lugar y las citas directo por WhatsApp.', en: 'Website for hair salons: all your services (color, cuts, nails, brows and makeup) in one place and appointments straight through WhatsApp.' } },
    { rubro: { es: 'Barbería', en: 'Barbershop' }, nombre: 'Casa Filo', estado: 'disponible', url: 'https://casafilo.vercel.app', imagen: 'img/demos/barberia.jpg?v=20261219c', video: 'img/demos/video/barberia.mp4?v=20261219c',
      tipo: { es: 'Barbería', en: 'Barbershop' },
      desc: { es: 'Web para barberías: lucí tu estilo y dejá que tus clientes reserven su cita por WhatsApp, sin llamadas de por medio.', en: 'Website for barbershops: show off your style and let customers book their appointment on WhatsApp, with no phone calls in between.' } },
    { rubro: { es: 'Gimnasio', en: 'Gym' }, nombre: 'Contrapeso', estado: 'disponible', url: 'https://contrapeso-gym.vercel.app', imagen: 'img/demos/gimnasio.jpg?v=20261219c', video: 'img/demos/video/gimnasio.mp4?v=20261219c',
      tipo: { es: 'Gimnasio', en: 'Gym' },
      desc: { es: 'Web para gimnasios: planes con precio, horarios y día de prueba por WhatsApp, para que la gente llegue sabiendo cuánto cuesta y a qué hora ir.', en: 'Website for gyms: priced plans, opening hours and a trial day through WhatsApp, so people arrive knowing what it costs and when to come.' } },
    { rubro: { es: 'Box de entrenamiento', en: 'Functional training box' }, nombre: 'Magnesio Box', estado: 'disponible', url: 'https://magnesio-box.vercel.app', imagen: 'img/demos/magnesio.jpg?v=20261219c', video: 'img/demos/video/magnesio.mp4?v=20261219c',
      tipo: { es: 'Box de entrenamiento funcional', en: 'Functional training box' },
      desc: { es: 'Web para boxes de entrenamiento: horarios, precios en colones y clase gratis para que la gente nueva se anime a llegar.', en: 'Website for training boxes: schedule, prices and a free class so newcomers feel like showing up.' } },
    { rubro: { es: 'Odontología', en: 'Dentistry' }, nombre: 'Dental Bajo el Roble', estado: 'disponible', url: 'https://bajo-el-roble-odontologia-demo.vercel.app', imagen: 'img/demos/odontologia.jpg?v=20261219c', video: 'img/demos/video/odontologia.mp4?v=20261219c',
      tipo: { es: 'Clínica dental', en: 'Dental clinic' },
      desc: { es: 'Web para clínicas dentales: planes de tratamiento con precio cerrado a la vista, para que el paciente decida con confianza y agende por WhatsApp.', en: 'Website for dental clinics: treatment plans with a fixed price in plain sight, so patients decide with confidence and book on WhatsApp.' } },
    { rubro: { es: 'Clínica o centro médico', en: 'Medical clinic' }, nombre: 'Centro Médico Ceiba', estado: 'disponible', url: 'https://clinicaweb-sigma.vercel.app', imagen: 'img/demos/clinica.jpg?v=20261219c', video: 'img/demos/video/clinica.mp4?v=20261219c',
      tipo: { es: 'Clínica o centro médico', en: 'Medical clinic' },
      desc: { es: 'Web para clínicas y centros médicos: tus especialidades, urgencias y exámenes en un solo lugar, con la cita a un mensaje de WhatsApp.', en: 'Website for clinics and medical centers: your specialties, emergencies and tests in one place, with the appointment one WhatsApp message away.' } },
    { rubro: { es: 'Fisioterapia', en: 'Physiotherapy' }, nombre: 'Andar Fisioterapia', estado: 'disponible', url: 'https://andar-fisioterapia-demo.vercel.app', imagen: 'img/demos/fisioterapia.jpg?v=20261219c', video: 'img/demos/video/fisioterapia.mp4?v=20261219c',
      tipo: { es: 'Clínica de fisioterapia', en: 'Physiotherapy clinic' },
      desc: { es: 'Web para fisioterapeutas: el paciente marca dónde le duele y ve el tratamiento, las sesiones y el precio antes de pedir su cita.', en: 'Website for physiotherapists: patients point to where it hurts and see the treatment, sessions and price before asking for an appointment.' } },
    { rubro: { es: 'Fotografía', en: 'Photography' }, nombre: 'Lente Vivo', estado: 'disponible', url: 'https://lente-vivo-fotografia-demo.vercel.app', imagen: 'img/demos/fotografia.jpg?v=20261219c', video: 'img/demos/video/fotografia.mp4?v=20261219c',
      tipo: { es: 'Estudio de fotografía', en: 'Photography studio' },
      desc: { es: 'Web para fotógrafos: paquetes y galería a la vista para graduaciones, carreras, sesiones y bodas, con contacto directo por WhatsApp.', en: 'Website for photographers: packages and gallery on display for graduations, races, sessions and weddings, with direct contact on WhatsApp.' } },
    { rubro: { es: 'Inmobiliaria', en: 'Real estate' }, nombre: 'Raíz Occidente', estado: 'disponible', url: 'https://raiz-occidente-inmobiliaria-demo.vercel.app', imagen: 'img/demos/inmobiliaria.jpg?v=20261219c', video: 'img/demos/video/inmobiliaria.mp4?v=20261219c',
      tipo: { es: 'Inmobiliaria', en: 'Real estate agency' },
      desc: { es: 'Web para inmobiliarias: propiedades por zona en un mapa, con los papeles revisados a la vista, para vender con más confianza.', en: 'Website for real estate agencies: properties by area on a map, with checked paperwork in plain sight, to sell with more confidence.' } },
    { rubro: { es: 'Taller mecánico', en: 'Auto repair shop' }, nombre: 'Biela Grecia', estado: 'disponible', url: 'https://biela-grecia-taller-demo.vercel.app', imagen: 'img/demos/taller.jpg?v=20261219c', video: 'img/demos/video/taller.mp4?v=20261219c',
      tipo: { es: 'Taller mecánico', en: 'Auto repair shop' },
      desc: { es: 'Web para talleres mecánicos: tu cliente dice qué luz o ruido le preocupa, ve qué se revisa y cuánto cuesta, y te escribe por WhatsApp.', en: 'Website for auto repair shops: your customer says which light or noise worries them, sees what gets checked and what it costs, and writes to you on WhatsApp.' } },
    { rubro: { es: 'Venta de autos', en: 'Car dealership' }, nombre: 'Cañaveral Motors', estado: 'disponible', url: 'https://canaveral-autos-demo.vercel.app', imagen: 'img/demos/autos.jpg?v=20261219c', video: 'img/demos/video/autos.mp4?v=20261219c',
      tipo: { es: 'Venta de autos usados', en: 'Used car dealership' },
      desc: { es: 'Web para venta de autos: catálogo con filtros, papeles a la vista y calculadora de cuota, para que el comprador llegue decidido.', en: 'Website for car dealerships: a filtered catalog, paperwork in plain sight and an installment calculator, so buyers arrive ready to decide.' } },
    { rubro: { es: 'Vidrios para autos', en: 'Auto glass' }, nombre: 'Cristal Ruta', estado: 'disponible', url: 'https://cristal-ruta-vidrios-demo.vercel.app', imagen: 'img/demos/vidrios.jpg?v=20261219c', video: 'img/demos/video/vidrios.mp4?v=20261219c',
      tipo: { es: 'Vidrios para autos', en: 'Auto glass' },
      desc: { es: 'Web para vidrierías de autos: cotización de parabrisas o polarizado en un minuto, con precio estimado al instante y servicio a domicilio.', en: 'Website for auto glass shops: a windshield or tint quote in a minute, with an instant estimated price and at-home service.' } },
    { rubro: { es: 'Ferretería', en: 'Hardware store' }, nombre: 'Ferretería El Cerro Alto', estado: 'disponible', url: 'https://cerro-alto-ferreteria-demo.vercel.app', imagen: 'img/demos/ferreteria.jpg?v=20261219c', video: 'img/demos/video/ferreteria.mp4?v=20261219c',
      tipo: { es: 'Ferretería', en: 'Hardware store' },
      desc: { es: 'Web para ferreterías: tus ofertas de la semana y tus departamentos a un clic, con cotización por WhatsApp y entrega en la obra.', en: 'Website for hardware stores: your weekly offers and departments one click away, with quotes on WhatsApp and delivery to the job site.' } },
    { rubro: { es: 'Videojuegos', en: 'Video games' }, nombre: 'Nivel Uno Games', estado: 'disponible', url: 'https://nivel-uno-videojuegos-demo.vercel.app', imagen: 'img/demos/videojuegos.jpg?v=20261219c', video: 'img/demos/video/videojuegos.mp4?v=20261219c',
      tipo: { es: 'Tienda de videojuegos', en: 'Video game store' },
      desc: { es: 'Web para tiendas de videojuegos: catálogo de consolas y juegos, reserva de estación en la sala y pedidos por WhatsApp.', en: 'Website for video game stores: a catalog of consoles and games, gaming station bookings and orders through WhatsApp.' } }
  ];
  var DEMO_TXT = {
    es: { tag: 'Demo', soon: 'En proceso', live: 'Disponible', fict: 'Demo con un negocio ficticio.', open: 'Ver demo', shot: 'Captura de la demo', moreChip: '¿Tu negocio?', moreTitle: 'Tu web, a tu medida', moreDesc: 'Contanos qué hacés y la armamos desde cero, con el estilo y los botones que tu negocio necesita.', moreBtn: 'Contanos qué hacés', moreUrl: 'tu-negocio.com' },
    en: { tag: 'Demo', soon: 'In progress', live: 'Available', fict: 'Demo with a fictional business.', open: 'View demo', shot: 'Screenshot of the demo', moreChip: 'Your business?', moreTitle: 'Your website, made to measure', moreDesc: 'Tell us what you do and we build it from scratch, with the style and buttons your business needs.', moreBtn: 'Tell us what you do', moreUrl: 'your-business.com' }
  };

  var linkedId = null; // guía única que llegó por ?g=
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'style') { node.style.cssText = attrs[k]; }
      else if (k.indexOf('on') === 0) { node.addEventListener(k.slice(2).toLowerCase(), attrs[k]); }
      else { node.setAttribute(k, attrs[k]); }
    });
    (children || []).forEach(function (c) {
      if (typeof c === 'string') { node.appendChild(document.createTextNode(c)); }
      else if (c) { node.appendChild(c); }
    });
    return node;
  }

  function svgCheck(color) {
    var wrap = document.createElement('div');
    wrap.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="' + color + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7"></path></svg>';
    return wrap.firstChild;
  }

  // Icono animado de cada guia: [dibujo SVG (viewBox 24), animacion]. Solo constantes propias, nunca datos externos.
  var IC = {
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    lines: '<path d="M4 6h16M4 12h10M4 18h13"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    puzzle: '<path d="M10 4a2 2 0 1 1 4 0v2h3a1 1 0 0 1 1 1v3h-2a2 2 0 1 0 0 4h2v3a1 1 0 0 1-1 1h-3v-2a2 2 0 1 0-4 0v2H7a1 1 0 0 1-1-1v-3h2a2 2 0 1 0 0-4H6V7a1 1 0 0 1 1-1h3z"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M12 15h5"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    filedown: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6m-3-3 3 3 3-3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    chat: '<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
    network: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    fileplus: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/>',
    bars: '<path d="M5 20V12M12 20V5M19 20v-9"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    plug: '<path d="M9 2v6M15 2v6M7 8h10v4a5 5 0 0 1-10 0z"/><path d="M12 17v5"/>',
    sparkles: '<path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    window: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
    scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.6a6.5 6.5 0 0 1 3 5.4"/>',
    sliders: '<path d="M4 6h8M18 6h2M4 12h2M12 12h8M4 18h10M20 18h0"/><circle cx="15" cy="6" r="2.2"/><circle cx="9" cy="12" r="2.2"/><circle cx="17" cy="18" r="2.2"/>'
  };
  var GUIA_ICON = {
    c01: ['lines', 'wiggle'], c02: ['doc', 'float'], c03: ['folder', 'float'], c04: ['puzzle', 'wiggle'], c05: ['terminal', 'pulse'],
    c06: ['layers', 'float'], c07: ['filedown', 'bob'], c08: ['search', 'pulse'], c09: ['phone', 'wiggle'], c10: ['code', 'pulse'],
    c11: ['briefcase', 'float'], c12: ['award', 'float'], c13: ['chat', 'pulse'], c14: ['target', 'pulse'], c15: ['globe', 'spin'],
    c16: ['video', 'pulse'], c17: ['compass', 'spin'], c18: ['pen', 'wiggle'], c19: ['table', 'float'], c20: ['network', 'pulse'],
    c21: ['search', 'wiggle'], c22: ['lock', 'pulse'], c23: ['fileplus', 'bob'], c24: ['bars', 'pulse'], c25: ['clock', 'pulse'],
    c26: ['shield', 'pulse'], c27: ['play', 'pulse'], c28: ['window', 'float'], c29: ['scan', 'pulse'], c30: ['users', 'float'], c31: ['sliders', 'wiggle'], c32: ['window', 'bob'],
    c33: ['layers', 'float'], c34: ['globe', 'bob'], c35: ['bars', 'wiggle'], c36: ['phone', 'pulse'], c37: ['target', 'pulse'], c38: ['search', 'bob'], c39: ['window', 'pulse'], c40: ['phone', 'float'], c41: ['window', 'bob'], c42: ['chat', 'pulse'], c43: ['network', 'pulse'],
    n01: ['video', 'pulse'], n02: ['user', 'float'], n03: ['plug', 'bob'], n04: ['sparkles', 'spin'], n05: ['shield', 'pulse'], n06: ['clock', 'pulse'], n07: ['chat', 'float'],
    a01: ['target', 'pulse'], a02: ['layers', 'float'], a03: ['network', 'pulse'], a04: ['puzzle', 'wiggle'], a05: ['code', 'pulse'], a06: ['briefcase', 'float'], a07: ['shield', 'pulse'], a08: ['compass', 'spin'], a09: ['lines', 'bob']
  };

  function guiaIcon(id, on) {
    var d = GUIA_ICON[id] || ['sparkles', 'pulse'];
    var wrap = document.createElement('div');
    wrap.className = 'guide-ic ic-' + d[1] + (on ? ' is-on' : '');
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + IC[d[0]] + '</svg>';
    return wrap;
  }

  function renderGuiaCard(g) {
    var on = !!picked[g.id];
    var title = lang === 'en' ? g.titleEn : g.title;
    var desc = lang === 'en' ? g.descEn : g.desc;
    var card = el('div', {
      class: 'reveal lift is-in guide-card',
      style: 'scroll-snap-align:start;flex:0 0 300px;background:#ffffff;border:2px solid ' + (on ? ACCENT : '#E8EAEF') + ';border-radius:18px;overflow:hidden;display:flex;flex-direction:column;cursor:pointer;',
      onClick: function () {
        var first = !Object.keys(picked).length; // solo la primera selección baja al formulario
        var adding = !picked[g.id];
        if (adding) { picked[g.id] = true; } else { delete picked[g.id]; }
        renderGuias();
        if (adding && first) { scrollToEl(document.getElementById('guias-form')); }
      }
    });

    var dot = el('div', {
      style: 'width:24px;height:24px;border-radius:50%;border:1.5px solid ' + (on ? '#ffffff' : 'rgba(255,255,255,.55)') + ';background:' + (on ? '#ffffff' : 'transparent') + ';display:flex;align-items:center;justify-content:center;'
    }, [svgCheck(on ? '#1A4DFF' : 'transparent')]);

    // Encabezado azul con el título; la descripción va abajo.
    card.appendChild(el('div', { style: 'background:linear-gradient(135deg,#1A4DFF 0%,#3D7BFF 100%);padding:22px 24px;display:flex;flex-direction:column;gap:16px;min-height:178px;' }, [
      el('div', { style: 'display:flex;justify-content:space-between;align-items:center;' }, [guiaIcon(g.id, on), dot]),
      el('h3', { style: 'font-size:18px;line-height:1.3;font-weight:700;color:#ffffff;' }, [title])
    ]));
    card.appendChild(el('div', { style: 'padding:20px 24px 22px;display:flex;flex-direction:column;gap:16px;flex:1;' }, [
      el('p', { style: 'font-size:14.5px;line-height:1.62;color:#5A5F6E;flex-grow:1;' }, [desc]),
      el('span', { style: 'font-size:14.5px;font-weight:600;color:' + ACCENT + ';' }, [on ? t().selected : t().pickToSelect])
    ]));

    return card;
  }

  function scrollToEl(node) {
    var header = document.getElementById('site-header');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var top = node.getBoundingClientRect().top + window.pageYOffset - (header ? header.offsetHeight : 0) - 16;
    window.scrollTo({ top: top, behavior: reduce ? 'instant' : 'smooth' });
  }

  function renderGuias() {
    var railNegocio = document.getElementById('rail-guias-negocio');
    var railClaude = document.getElementById('rail-guias-claude');
    if (!railNegocio || !railClaude) { return; }
    var leftNegocio = railNegocio.scrollLeft;
    var leftClaude = railClaude.scrollLeft;
    railNegocio.innerHTML = '';
    railClaude.innerHTML = '';
    // Las guías nuevas se agregan al final de GUIAS y se muestran primero (a la izquierda) en cada fila.
    GUIAS.filter(function (g) { return g.tag === 'negocio'; }).reverse().forEach(function (g) { railNegocio.appendChild(renderGuiaCard(g)); });
    GUIAS.filter(function (g) { return g.tag === 'claude'; }).reverse().forEach(function (g) { railClaude.appendChild(renderGuiaCard(g)); });

    var railCero = document.getElementById('rail-guias-cero');
    if (railCero) {
      var leftCero = railCero.scrollLeft;
      railCero.innerHTML = '';
      GUIAS.filter(function (g) { return g.tag === 'cero'; }).forEach(function (g) { railCero.appendChild(renderGuiaCard(g)); });
      railCero.scrollLeft = leftCero;
    }
    railNegocio.scrollLeft = leftNegocio;
    railClaude.scrollLeft = leftClaude;

    var count = Object.keys(picked).length;
    var form = document.getElementById('guias-form');
    var empty = document.getElementById('guias-empty');

    if (count > 0) {
      form.hidden = false; empty.hidden = true;
      var linked = count === 1 && picked[linkedId] ? GUIAS.filter(function (g) { return g.id === linkedId; })[0] : null;
      document.getElementById('picked-title').textContent = linked ? (lang === 'en' ? linked.titleEn : linked.title) : t().pickedTitle(count);
      document.getElementById('submit-guias').textContent = t().downloadLabel(count);
    } else {
      form.hidden = true; empty.hidden = false;
    }
  }

  function showFieldError(inputId, errorId, message) {
    var input = document.getElementById(inputId);
    var errorEl = document.getElementById(errorId);
    if (message) {
      input.style.borderColor = '#C0392B';
      errorEl.textContent = message;
      errorEl.hidden = false;
      return false;
    }
    input.style.borderColor = '#DDE0E7';
    errorEl.hidden = true;
    errorEl.textContent = '';
    return true;
  }

  function clearFieldError(inputId, errorId) {
    document.getElementById(inputId).style.borderColor = '#DDE0E7';
    var errorEl = document.getElementById(errorId);
    errorEl.hidden = true;
    errorEl.textContent = '';
  }

  function postOnce(url, payload) {
    if (typeof fetch !== 'function') { return Promise.reject(new Error('fetch_unsupported')); }
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, REQUEST_TIMEOUT_MS) : null;
    var options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    };
    if (controller) { options.signal = controller.signal; }
    return fetch(url, options).then(function (res) {
      clearTimeout(timer);
      if (!res.ok) { throw new Error('http_' + res.status); }
    }, function (err) {
      clearTimeout(timer);
      throw err;
    });
  }

  // Reintenta solo si el fallo es del servidor (5xx), limite de peticiones (429) o falta de conexion.
  // No reintenta errores de validacion (4xx) ni cortes por tiempo: en ese caso el dato pudo haberse guardado y se duplicaria.
  var RETRY_DELAYS_MS = [3000, 10000];

  function isRetryable(err) {
    var m = String((err && err.message) || '');
    if (/^http_(5\d\d|429)$/.test(m)) { return true; }
    return !!err && err.name === 'TypeError';
  }

  function postJSON(url, payload) {
    var attempt = 0;
    function run() {
      return postOnce(url, payload).catch(function (err) {
        if (attempt >= RETRY_DELAYS_MS.length || !isRetryable(err)) { throw err; }
        var wait = RETRY_DELAYS_MS[attempt] + Math.floor(Math.random() * 3000);
        attempt += 1;
        return new Promise(function (resolve) { setTimeout(resolve, wait); }).then(run);
      });
    }
    return run();
  }

  function setSending(btn, on, restoreText) {
    btn.disabled = on;
    btn.style.opacity = on ? '.65' : '';
    btn.style.cursor = on ? 'default' : '';
    btn.setAttribute('aria-busy', on ? 'true' : 'false');
    btn.textContent = on ? t().sending : restoreText;
  }

  var modalEl = document.getElementById('modal');
  var modalReturnFocus = null;
  var ICON_OK = '<svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="width:26px;height:26px" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7"></path></svg>';
  var ICON_ERR = '<svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="width:26px;height:26px" aria-hidden="true"><path d="M12 6.5v7M12 17.5h.01"></path></svg>';

  function openModal(kind, returnFocusEl) {
    var s = t();
    var isErr = kind === 'error';
    var title = isErr ? s.errorTitle : (kind === 'guias' ? s.guiasOkTitle : s.contactOkTitle);
    var text = isErr ? s.errorText : (kind === 'guias' ? s.guiasOkText : s.contactOkText);
    var icon = document.getElementById('modal-icon');
    icon.className = 'modal-icon ' + (isErr ? 'err' : 'ok');
    icon.innerHTML = isErr ? ICON_ERR : ICON_OK;
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-text').textContent = text;
    document.getElementById('modal-ok').textContent = s.modalOk;
    document.getElementById('modal-x').setAttribute('aria-label', s.modalClose);
    modalReturnFocus = returnFocusEl || null;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('modal-ok').focus();
  }

  function closeModal() {
    if (modalEl.hidden) { return; }
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (modalReturnFocus && document.body.contains(modalReturnFocus)) { modalReturnFocus.focus(); }
    modalReturnFocus = null;
  }

  modalEl.querySelectorAll('[data-close]').forEach(function (node) { node.addEventListener('click', closeModal); });
  document.addEventListener('keydown', function (e) {
    if (modalEl.hidden) { return; }
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key === 'Tab') {
      var items = [document.getElementById('modal-x'), document.getElementById('modal-ok')];
      var i = items.indexOf(document.activeElement);
      if (i === -1) { e.preventDefault(); items[1].focus(); }
      else if (e.shiftKey && i === 0) { e.preventDefault(); items[1].focus(); }
      else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
    }
  });

  ['guia-nombre', 'c-nombre'].forEach(function (id) {
    var node = document.getElementById(id);
    if (node) { node.addEventListener('input', function () { clearFieldError(id, id + '-error'); }); }
  });
  ['guia-correo', 'c-correo'].forEach(function (id) {
    var node = document.getElementById(id);
    if (node) { node.addEventListener('input', function () { clearFieldError(id, id + '-error'); }); }
  });

  var clearPicksBtn = document.getElementById('clear-picks');
  if (clearPicksBtn) {
    clearPicksBtn.addEventListener('click', function () {
      picked = {};
      renderGuias();
    });
  }

  var submitGuiasBtn = document.getElementById('submit-guias');
  if (submitGuiasBtn) { submitGuiasBtn.addEventListener('click', function () {
    var btn = this;
    if (btn.disabled) { return; }
    var nombre = document.getElementById('guia-nombre').value.trim();
    var correo = document.getElementById('guia-correo').value.trim();

    var nameOk = showFieldError('guia-nombre', 'guia-nombre-error', nombre ? null : t().nameRequired);
    var emailOk;
    if (!correo) {
      emailOk = showFieldError('guia-correo', 'guia-correo-error', t().emailRequired);
    } else if (!EMAIL_RE.test(correo)) {
      emailOk = showFieldError('guia-correo', 'guia-correo-error', t().emailInvalid);
    } else {
      emailOk = showFieldError('guia-correo', 'guia-correo-error', null);
    }

    var empresaSel = document.querySelector('input[name="guia-empresa"]:checked');
    var empresaBox = document.getElementById('guia-empresa');
    var empresaErr = document.getElementById('guia-empresa-error');
    if (!empresaSel) {
      empresaBox.classList.add('err');
      empresaErr.textContent = t().companyRequired;
      empresaErr.hidden = false;
    } else {
      empresaBox.classList.remove('err');
      empresaErr.hidden = true;
      empresaErr.textContent = '';
    }

    if (!nameOk || !emailOk || !empresaSel) { return; }

    var restoreText = btn.textContent;
    var guias = GUIAS.filter(function (g) { return picked[g.id]; }).map(function (g) { return g.id + ': ' + g.title; });

    setSending(btn, true);
    postJSON(WEBHOOKS.recursos, {
      nombre: nombre,
      correo: correo,
      empresa: empresaSel.value,
      guias: guias,
      idioma: lang,
      website: document.getElementById('guia-website').value
    }).then(function () {
      picked = {};
      document.getElementById('guia-nombre').value = '';
      document.getElementById('guia-correo').value = '';
      empresaSel.checked = false;
      renderGuias();
      openModal('guias', null);
    }, function () {
      openModal('error', btn);
    }).then(function () {
      setSending(btn, false, restoreText);
    });
  }); }

  var addMore = document.getElementById('add-more');
  if (addMore) { addMore.addEventListener('click', function () { scrollToEl(document.getElementById('guias')); }); }

  // Cada flecha avanza una tarjeta exacta (su ancho más la separación).
  function railStep(rail) {
    var card = rail.firstElementChild;
    return card ? card.getBoundingClientRect().width + (parseFloat(getComputedStyle(rail).columnGap) || 20) : 340;
  }
  document.querySelectorAll('[data-rail-left]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var rail = document.getElementById(btn.getAttribute('data-rail-left'));
      if (rail) { rail.scrollBy({ left: -railStep(rail), behavior: 'smooth' }); }
    });
  });
  document.querySelectorAll('[data-rail-right]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var rail = document.getElementById(btn.getAttribute('data-rail-right'));
      if (rail) { rail.scrollBy({ left: railStep(rail), behavior: 'smooth' }); }
    });
  });

  document.querySelectorAll('[data-scroll]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.getElementById(btn.getAttribute('data-scroll'));
      if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  var PHONE_DIGIT_LENGTHS = {
    '+506': [8, 8], '+507': [7, 8], '+52': [10, 10], '+57': [10, 10],
    '+54': [10, 10], '+56': [9, 9], '+51': [9, 9], '+593': [9, 9],
    '+502': [8, 8], '+503': [8, 8], '+504': [8, 8], '+505': [8, 8],
    '+1': [10, 10], '+34': [9, 9], '+55': [10, 11], '+44': [10, 10],
    '+33': [9, 9], '+49': [6, 11], '+39': [9, 10], '+351': [9, 9]
  };

  function validatePhone(countryOption, rawValue) {
    var code = (countryOption || '').split(' ')[0];
    var range = PHONE_DIGIT_LENGTHS[code] || [6, 14];
    var digits = (rawValue || '').replace(/\D/g, '');
    if (!digits) { return t().phoneRequired; }
    if (digits.length < range[0] || digits.length > range[1]) {
      return t().phoneInvalid(code, t().digitsWord(range[0], range[1]), digits.length);
    }
    return null;
  }

  var telInput = document.getElementById('c-telefono');
  var telSelect = document.getElementById('c-pais-tel');
  var cSubmitBtn = document.getElementById('c-submit');

  if (telInput && telSelect) {
    telInput.addEventListener('input', function () { clearFieldError('c-telefono', 'c-tel-error'); });
    telSelect.addEventListener('change', function () { clearFieldError('c-telefono', 'c-tel-error'); });
  }

  if (cSubmitBtn) { cSubmitBtn.addEventListener('click', function () {
    var btn = this;
    if (btn.disabled) { return; }
    var nombre = document.getElementById('c-nombre').value.trim();
    var correo = document.getElementById('c-correo').value.trim();

    var nameOk = showFieldError('c-nombre', 'c-nombre-error', nombre ? null : t().nameRequired);
    var emailOk;
    if (!correo) {
      emailOk = showFieldError('c-correo', 'c-correo-error', t().emailRequired);
    } else if (!EMAIL_RE.test(correo)) {
      emailOk = showFieldError('c-correo', 'c-correo-error', t().emailInvalid);
    } else {
      emailOk = showFieldError('c-correo', 'c-correo-error', null);
    }

    var phoneErr = validatePhone(telSelect.value, telInput.value);
    var phoneOk = showFieldError('c-telefono', 'c-tel-error', phoneErr);

    if (!nameOk || !emailOk || !phoneOk) { return; }

    var restoreText = btn.textContent;
    var code = (telSelect.value || '').split(' ')[0];
    var digits = telInput.value.replace(/\D/g, '');

    setSending(btn, true);
    postJSON(WEBHOOKS.llamada, {
      nombre: nombre,
      correo: correo,
      telefono: code + ' ' + digits,
      mensaje: document.getElementById('c-mensaje').value.trim(),
      idioma: lang,
      website: document.getElementById('c-website').value
    }).then(function () {
      document.getElementById('c-nombre').value = '';
      document.getElementById('c-correo').value = '';
      telInput.value = '';
      document.getElementById('c-mensaje').value = '';
      openModal('contacto', null);
    }, function () {
      openModal('error', btn);
    }).then(function () {
      setSending(btn, false, restoreText);
    });
  }); }

  function renderDemos() {
    var grid = document.getElementById('demos-grid');
    if (!grid) { return; }
    var d = DEMO_TXT[lang];
    while (grid.firstChild) { grid.removeChild(grid.firstChild); }
    if (renderDemos.io) { renderDemos.io.disconnect(); }
    var videos = [];
    var reduceMv = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    DEMOS.forEach(function (demo) {
      var ok = demo.estado === 'disponible' && /^https:\/\//.test(demo.url || '');
      var card = document.createElement('article'); card.className = 'wb-card';
      var shot = document.createElement('div'); shot.className = 'wb-shot';
      var bar = document.createElement('div'); bar.className = 'wb-bar'; bar.setAttribute('aria-hidden', 'true');
      for (var k = 0; k < 3; k++) { bar.appendChild(document.createElement('i')); }
      var host = '';
      if (ok) { try { host = new URL(demo.url).hostname; } catch (e) { host = ''; } }
      var urlEl = document.createElement('span'); urlEl.className = 'wb-url'; urlEl.textContent = host; bar.appendChild(urlEl);
      var tag = document.createElement('span'); tag.className = 'wb-tag'; tag.textContent = d.tag; bar.appendChild(tag);
      shot.appendChild(bar);
      var view = document.createElement('div'); view.className = 'wb-view';
      if (ok && demo.imagen && demo.video && !reduceMv) {
        // Vista previa en loop: mudo, liviano, con la captura fija como poster (se ve mientras carga o si no hay video).
        var vid = document.createElement('video'); vid.muted = true; vid.loop = true; vid.playsInline = true; vid.preload = 'metadata';
        vid.setAttribute('muted', ''); vid.setAttribute('playsinline', ''); vid.poster = demo.imagen; vid.src = demo.video;
        vid.setAttribute('aria-label', d.shot + (demo.nombre ? ': ' + demo.nombre : '')); view.appendChild(vid); videos.push(vid);
      } else if (ok && demo.imagen) {
        var img = document.createElement('img'); img.src = demo.imagen; img.alt = d.shot + (demo.nombre ? ': ' + demo.nombre : ''); img.width = 1000; img.height = 625; img.loading = 'lazy'; view.appendChild(img);
      } else {
        var ph = document.createElement('div'); ph.className = 'wb-ph'; ph.setAttribute('aria-hidden', 'true');
        ph.appendChild(document.createElement('i')); ph.appendChild(document.createElement('i')); ph.appendChild(document.createElement('i'));
        view.appendChild(ph);
      }
      shot.appendChild(view);
      var body = document.createElement('div'); body.className = 'wb-body';
      if (ok && demo.tipo) { var chip = document.createElement('span'); chip.className = 'wb-chip'; chip.textContent = demo.tipo[lang]; body.appendChild(chip); }
      var h = document.createElement('h3'); h.textContent = (ok && demo.nombre) ? demo.nombre : demo.rubro[lang]; body.appendChild(h);
      if (ok && demo.desc) { var ds = document.createElement('p'); ds.className = 'wb-desc'; ds.textContent = demo.desc[lang]; body.appendChild(ds); }
      if (!ok) { var est = document.createElement('span'); est.className = 'est'; est.textContent = d.soon; body.appendChild(est); }
      var fi = document.createElement('small'); fi.textContent = d.fict; body.appendChild(fi);
      if (ok) {
        var a = document.createElement('a'); a.className = 'sv-btn'; a.href = demo.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = d.open; body.appendChild(a);
      }
      card.appendChild(shot); card.appendChild(body); grid.appendChild(card);
    });
    // Los videos solo corren cuando la tarjeta está a la vista (ahorra batería y datos en celular).
    if ('IntersectionObserver' in window && videos.length) {
      renderDemos.io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { var pr = en.target.play(); if (pr && pr.catch) { pr.catch(function () {}); } } else { en.target.pause(); }
        });
      }, { threshold: 0.25 });
      videos.forEach(function (v) { renderDemos.io.observe(v); });
    }

  }

  function applyLang(newLang) {
    lang = newLang;
    document.getElementById('lang-es').classList.toggle('is-active', lang === 'es');
    document.getElementById('lang-en').classList.toggle('is-active', lang === 'en');
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-en]').forEach(function (node) {
      if (!node.hasAttribute('data-es')) { node.setAttribute('data-es', node.textContent); }
      node.textContent = lang === 'en' ? node.getAttribute('data-en') : node.getAttribute('data-es');
    });

    document.querySelectorAll('[data-en-ph]').forEach(function (node) {
      if (!node.hasAttribute('data-es-ph')) { node.setAttribute('data-es-ph', node.getAttribute('placeholder')); }
      node.setAttribute('placeholder', lang === 'en' ? node.getAttribute('data-en-ph') : node.getAttribute('data-es-ph'));
    });

    document.querySelectorAll('[data-en-aria]').forEach(function (node) {
      if (!node.hasAttribute('data-es-aria')) { node.setAttribute('data-es-aria', node.getAttribute('aria-label')); }
      node.setAttribute('aria-label', lang === 'en' ? node.getAttribute('data-en-aria') : node.getAttribute('data-es-aria'));
    });

    var rootEl = document.documentElement;
    if (rootEl.hasAttribute('data-en-title')) {
      if (!rootEl.hasAttribute('data-es-title')) { rootEl.setAttribute('data-es-title', document.title); }
      document.title = lang === 'en' ? rootEl.getAttribute('data-en-title') : rootEl.getAttribute('data-es-title');
    }
    if (rootEl.hasAttribute('data-en-desc')) {
      var metaD = document.querySelector('meta[name="description"]');
      if (metaD) {
        if (!rootEl.hasAttribute('data-es-desc')) { rootEl.setAttribute('data-es-desc', metaD.getAttribute('content')); }
        metaD.setAttribute('content', lang === 'en' ? rootEl.getAttribute('data-en-desc') : rootEl.getAttribute('data-es-desc'));
      }
    }

    var privacyLink = document.getElementById('privacy-link');
    if (privacyLink) { privacyLink.href = lang === 'en' ? 'privacidad.html?lang=en' : 'privacidad.html'; }

    if (window.$chatwoot && typeof window.$chatwoot.setLocale === 'function') { window.$chatwoot.setLocale(lang); }
    renderGuias();
    renderDemos();
    if (typeof syncHeaderSpacer === 'function') { syncHeaderSpacer(); }
  }

  document.getElementById('lang-es').addEventListener('click', function () { applyLang('es'); });
  document.getElementById('lang-en').addEventListener('click', function () { applyLang('en'); });

  var siteHeader = document.getElementById('site-header');
  var headerSpacer = document.getElementById('header-spacer');
  if (siteHeader && headerSpacer) {
    var syncHeaderSpacer = function () { headerSpacer.style.height = siteHeader.offsetHeight + 'px'; };
    syncHeaderSpacer();
    window.addEventListener('resize', syncHeaderSpacer);
  }

  document.body.setAttribute('data-anim', 'on');
  var reveals = document.querySelectorAll('.reveal');
  if (typeof IntersectionObserver === 'undefined') {
    reveals.forEach(function (r) { r.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in'); io.unobserve(e.target);
          (function (n) { setTimeout(function () { n.style.transitionDelay = '0s'; }, 1400); })(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (r) { io.observe(r); });
  }


  // Preguntas frecuentes: apertura y cierre con animación fluida (altura + desvanecido).
  (function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('details.faq-item').forEach(function (d) {
      var sum = d.querySelector('summary');
      var body = d.querySelector('summary ~ *');
      if (!sum || !body || !d.animate) return;
      var anim = null;
      function done(open) {
        anim = null;
        d.open = open;
        d.removeAttribute('data-open');
        d.style.overflow = '';
        d.style.height = '';
      }
      sum.addEventListener('click', function (e) {
        e.preventDefault();
        if (anim) anim.cancel();
        var abrir = !d.open || d.getAttribute('data-open') === 'false';
        if (reduce) { d.open = abrir; return; }
        var start = d.offsetHeight;
        d.style.overflow = 'hidden';
        d.setAttribute('data-open', abrir ? 'true' : 'false');
        d.open = true;
        var end = abrir ? d.scrollHeight + (d.offsetHeight - d.clientHeight) : sum.offsetHeight + (d.offsetHeight - d.clientHeight);
        if (abrir) { d.style.height = start + 'px'; end = d.scrollHeight + (d.offsetHeight - d.clientHeight); }
        anim = d.animate({ height: [start + 'px', end + 'px'] }, { duration: 360, easing: 'cubic-bezier(.22,.8,.3,1)' });
        body.animate({ opacity: abrir ? [0, 1] : [1, 0] }, { duration: abrir ? 320 : 200, easing: 'ease', fill: 'both' });
        anim.onfinish = function () { done(abrir); };
        anim.oncancel = function () { anim = null; };
      });
    });
  })();


  // "¿Tienes una empresa?": al elegir una opción se limpia el error.
  (function () {
    var radios = document.querySelectorAll('input[name="guia-empresa"]');
    radios.forEach(function (r) {
      r.addEventListener('change', function () {
        var box = document.getElementById('guia-empresa');
        var err = document.getElementById('guia-empresa-error');
        box.classList.remove('err');
        err.hidden = true;
        err.textContent = '';
      });
    });
  })();


  // Chat de la web (Chatwoot en servidor propio): burbuja a la izquierda; el botón "Probalo acá" lo abre.
  (function () {
    var BASE_URL = 'https://chatwoot.neiro.agency';
    var abrirAlCargar = false;
    window.chatwootSettings = { position: 'left', locale: lang === 'en' ? 'en' : 'es', launcherTitle: lang === 'en' ? 'Chat with us' : 'Chatea con nosotros' };
    window.addEventListener('chatwoot:ready', function () {
      if (window.$chatwoot && lang === 'en') { window.$chatwoot.setLocale('en'); }
      if (abrirAlCargar && window.$chatwoot) { window.$chatwoot.toggle('open'); abrirAlCargar = false; }
    });
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest ? e.target.closest('[data-open-chat]') : null;
      if (!trigger) { return; }
      e.preventDefault();
      if (window.$chatwoot && typeof window.$chatwoot.toggle === 'function') { window.$chatwoot.toggle('open'); }
      else { abrirAlCargar = true; }
    });
    // Misma animación al pasar el mouse que el botón de WhatsApp (sube y crece un poco, con sombra).
    var estilo = document.createElement('style');
    estilo.textContent = '.woot-widget-bubble { transition: transform .4s cubic-bezier(.34,1.56,.64,1), box-shadow .3s ease !important; }'
      + '.woot-widget-bubble:hover { transform: translateY(-3px) scale(1.06) !important; box-shadow: 0 14px 32px rgba(255,114,12,.5) !important; }'
      + '.woot-widget-bubble:active { transform: translateY(0) scale(1) !important; box-shadow: none !important; }';
    document.head.appendChild(estilo);
    function cargar() {
      var g = document.createElement('script');
      g.src = BASE_URL + '/packs/js/sdk.js';
      g.async = true;
      g.onload = function () { window.chatwootSDK.run({ websiteToken: 'Np7ycQNH9ZPVTgWfWijWkXtg', baseUrl: BASE_URL }); };
      document.head.appendChild(g);
    }
    if (document.readyState === 'complete') { cargar(); } else { window.addEventListener('load', cargar); }
  })();

  // Enlace directo: recursos.html?g=c21 (o ?g=c21,c36) abre con esas guías marcadas y baja al formulario.
  // Del parámetro solo se usan los ids que existen en GUIAS; su texto nunca se escribe en la página.
  var guiasForm = document.getElementById('guias-form');
  var linkParam = guiasForm && window.URLSearchParams ? new URLSearchParams(window.location.search).get('g') : null;
  if (linkParam) {
    var wanted = linkParam.toLowerCase().split(',').map(function (s) { return s.trim(); });
    var found = GUIAS.filter(function (g) { return wanted.indexOf(g.id) !== -1; });
    found.forEach(function (g) { picked[g.id] = true; });
    if (found.length === 1) { linkedId = found[0].id; }
    if (found.length) {
      var goToForm = function () {
        var header = document.getElementById('site-header');
        var top = 0; // con offsetTop la animación de entrada del formulario no altera la medida
        for (var n = guiasForm; n; n = n.offsetParent) { top += n.offsetTop; }
        window.scrollTo({ top: top - (header ? header.offsetHeight : 0) - 16, behavior: 'instant' });
      };
      if (document.readyState === 'complete') { goToForm(); } else { window.addEventListener('load', goToForm); }
    }
  }

    // webs.html: selector 2D / 3D con deslizamiento horizontal (las webs 3D siguen en construcción)
  var wbPills = [].slice.call(document.querySelectorAll('.wb-pill'));
  if (wbPills.length) {
    var wbSlider = document.getElementById('wb-slider');
    var wbTrack = document.getElementById('wb-track');
    var wbPane = { '2d': document.getElementById('pane-2d'), '3d': document.getElementById('pane-3d') };
    var wbInd = document.querySelector('.wb-ind');
    var wbCurrent = '2d';
    var placeInd = function () {
      var on = document.querySelector('.wb-pill.is-active');
      if (wbInd && on) { wbInd.style.width = on.offsetWidth + 'px'; wbInd.style.transform = 'translateX(' + on.offsetLeft + 'px)'; }
    };
    var fitHeight = function () {
      if (wbSlider && wbPane[wbCurrent]) { wbSlider.style.height = wbPane[wbCurrent].offsetHeight + 'px'; }
    };
    var selectWb = function (kind, focus) {
      wbCurrent = kind;
      wbPills.forEach(function (p) {
        var on = p.getAttribute('data-wb') === kind;
        p.classList.toggle('is-active', on);
        p.setAttribute('aria-selected', on ? 'true' : 'false');
        p.setAttribute('tabindex', on ? '0' : '-1');
        if (on && focus) { p.focus(); }
      });
      Object.keys(wbPane).forEach(function (k) {
        var active = k === kind;
        if (active) { wbPane[k].removeAttribute('inert'); wbPane[k].setAttribute('aria-hidden', 'false'); }
        else { wbPane[k].setAttribute('inert', ''); wbPane[k].setAttribute('aria-hidden', 'true'); }
      });
      if (wbTrack) { wbTrack.classList.toggle('is-3d', kind === '3d'); }
      placeInd();
      fitHeight();
    };
    wbPills.forEach(function (p, i) {
      p.addEventListener('click', function () { selectWb(p.getAttribute('data-wb'), false); });
      p.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          selectWb(wbPills[(i + 1) % wbPills.length].getAttribute('data-wb'), true);
        }
      });
    });
    window.addEventListener('resize', function () { placeInd(); fitHeight(); });
    window.addEventListener('load', function () { placeInd(); fitHeight(); });
    if (typeof ResizeObserver === 'function') {
      var wbRo = new ResizeObserver(function () { fitHeight(); placeInd(); });
      Object.keys(wbPane).forEach(function (k) { if (wbPane[k]) { wbRo.observe(wbPane[k]); } });
    }
    placeInd();
    fitHeight();
  }

  var cMsg = document.getElementById('c-mensaje');
  if (cMsg && !cMsg.value) {
    var interes = new URLSearchParams(window.location.search).get('interes');
    if (interes === 'web') { cMsg.value = 'Me interesa una página web para mi negocio. Mi negocio se dedica a: '; }
  }

  // Desvanecido en los bordes de las filas de guías: avisa que hay más tarjetas y se quita al llegar al borde.
  document.querySelectorAll('.rail').forEach(function (rail) {
    function fade() {
      var max = rail.scrollWidth - rail.clientWidth;
      rail.style.setProperty('--fl', rail.scrollLeft > 4 ? '56px' : '0px');
      rail.style.setProperty('--fr', rail.scrollLeft < max - 4 ? '72px' : '0px');
    }
    rail.addEventListener('scroll', fade, { passive: true });
    window.addEventListener('resize', fade);
    if (typeof ResizeObserver === 'function') { new ResizeObserver(fade).observe(rail); }
    fade();
  });

  // Tira inclinada de demos en la portada de webs (decorativa): dos filas que se deslizan en direcciones opuestas.
  (function () {
    var strip = document.getElementById('wb-strip');
    if (!strip) { return; }
    var imgs = DEMOS.filter(function (d) { return d.imagen; });
    var half = Math.ceil(imgs.length / 2);
    [imgs.slice(0, half), imgs.slice(half)].forEach(function (set, idx) {
      var row = document.createElement('div'); row.className = 'wb-row r' + (idx + 1);
      for (var rep = 0; rep < 2; rep++) {
        set.forEach(function (d) {
          var m = document.createElement('div'); m.className = 'wb-mini';
          var bar = document.createElement('div'); bar.className = 'wb-mini-bar';
          for (var k = 0; k < 3; k++) { bar.appendChild(document.createElement('i')); }
          var img = document.createElement('img'); img.src = d.imagen; img.alt = ''; img.width = 1000; img.height = 625; img.loading = 'eager'; img.decoding = 'async';
          m.appendChild(bar); m.appendChild(img); row.appendChild(m);
        });
      }
      strip.appendChild(row);
    });
  })();

  // Altura real del menú fijo, para que la portada de webs llene exactamente la pantalla.
  (function () {
    var hd = document.getElementById('site-header');
    if (!hd) { return; }
    function setHh() { document.documentElement.style.setProperty('--hh', hd.offsetHeight + 'px'); }
    setHh();
    window.addEventListener('resize', setHh);
    if (typeof ResizeObserver === 'function') { new ResizeObserver(setHh).observe(hd); }
  })();

  // Botón discreto "Ver demos en 3D": aparece cuando ya se bajó mucho y sube suave hasta el selector 2D/3D.
  (function () {
    var fab = document.getElementById('wb-3d-fab');
    var pills = document.querySelector('.wb-pills');
    var tab3d = document.getElementById('tab-3d');
    if (!fab || !pills || !tab3d) { return; }
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function check() {
      var pastPills = pills.getBoundingClientRect().bottom < 0;
      var farDown = window.pageYOffset > window.innerHeight * 1.6;
      var foot = document.querySelector('.sec-footer');
      var nearFooter = foot && foot.getBoundingClientRect().top < window.innerHeight + 40;
      var on = pastPills && farDown && !nearFooter;
      fab.classList.toggle('is-on', on);
      fab.setAttribute('aria-hidden', on ? 'false' : 'true');
      fab.tabIndex = on ? 0 : -1;
    }
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    check();
    function glideTo(y, done) {
      var root = document.documentElement;
      var finished = false;
      function finish() { if (finished) { return; } finished = true; window.removeEventListener('scrollend', onEnd); done(); }
      function onEnd() { finish(); }
      // Desplazamiento suave nativo del navegador (va por la GPU, sin animar a mano en JS).
      if (reduce) { root.style.scrollBehavior = 'auto'; window.scrollTo(0, y); root.style.scrollBehavior = ''; finish(); return; }
      window.addEventListener('scrollend', onEnd);
      window.scrollTo({ top: y, behavior: 'smooth' });
      // Respaldo para navegadores sin "scrollend": esperar a que la posición se quede quieta.
      var last = -1, still = 0;
      var iv = window.setInterval(function () {
        var now = window.pageYOffset;
        still = (Math.abs(now - last) < 1) ? still + 1 : 0;
        last = now;
        if (finished) { window.clearInterval(iv); return; }
        if (still >= 3 || Math.abs(now - y) < 2) { window.clearInterval(iv); finish(); }
      }, 120);
      window.setTimeout(function () { window.clearInterval(iv); finish(); }, 4000);
    }
    fab.addEventListener('click', function () {
      var header = document.getElementById('site-header');
      var y = pills.getBoundingClientRect().top + window.pageYOffset - (header ? header.offsetHeight : 0) - 28;
      glideTo(y, function () { tab3d.click(); });
    });
  })();

  // Barras de Safari en iPhone: toman el color de fondo del body. Cuando el pie ya se ve, el body pasa a oscuro
  // para que no quede una franja blanca bajo el pie; el resto del tiempo queda blanco.
  (function () {
    var foot = document.querySelector('.sec-footer');
    if (!foot) { return; }
    var root = document.documentElement;
    function tint() {
      root.classList.toggle('bars-dark', foot.getBoundingClientRect().top < window.innerHeight * 0.85);
    }
    window.addEventListener('scroll', tint, { passive: true });
    window.addEventListener('resize', tint);
    tint();
  })();

  renderGuias();
  renderDemos();
})();
