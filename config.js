// Contenido de la formación. Se puede editar aquí: títulos, archivos y preguntas.
// ans = posición de la respuesta correcta empezando en 0 (0 = la primera opción).
window.SUPABASE_URL = 'https://jzidchzwdcpvlpmvbnnl.supabase.co';
window.SUPABASE_KEY = 'sb_publishable_ToJI9YU2MvLfGZWsphGR_w_6CCT1zOW';
window.RESPONSABLE = 'celia.peris@itfruit.com';
window.CURSO = {
 "title": "Formación de bienvenida Froozz",
 "intro": "En Froozz elaboramos fruta congelada recubierta de chocolate, y la calidad y la seguridad alimentaria dependen de cada persona. Completa estos pasos en orden: algunos son lecturas y otros vídeos cortos. Después de cada uno harás un test corto y tus notas se guardarán automáticamente.",
 "pass": 70,
 "maxTries": 3,
 "areas": [
  "Chocolatero",
  "Bañado",
  "Envasado",
  "Almacén"
 ],
 "modules": [
  {
   "kind": "video",
   "title": "Bienvenida a Froozz",
   "desc": "Quiénes somos: nuestra historia, nuestras marcas, valores y certificaciones.",
   "file": "videos/bienvenida.mp4",
   "area": "",
   "questions": []
  },
  {
   "kind": "doc",
   "title": "Política corporativa",
   "desc": "Lee con atención nuestra política de calidad, seguridad alimentaria, legalidad, autenticidad y sostenibilidad.",
   "file": "docs/politica-corporativa.pdf",
   "area": "",
   "questions": [
    {
     "q": "¿Qué sistema usa Froozz para identificar, evaluar y controlar los riesgos para la inocuidad de sus productos?",
     "opts": [
      "ISO 14001",
      "APPCC (Análisis de Peligros y Puntos Críticos de Control)",
      "Lean manufacturing",
      "Kanban"
     ],
     "ans": 1
    },
    {
     "q": "Según la política corporativa, ¿qué busca el principio de autenticidad?",
     "opts": [
      "Reducir costes de producción",
      "Aumentar las ventas",
      "Prevenir el fraude alimentario y garantizar la confianza en la calidad y procedencia de los productos",
      "Cambiar de proveedores cada año"
     ],
     "ans": 2
    },
    {
     "q": "¿Quién asume y lidera el compromiso de proteger la salud y seguridad de los empleados y el medio ambiente?",
     "opts": [
      "La Dirección, a través del Departamento de Calidad",
      "Los clientes",
      "Los proveedores",
      "Nadie en concreto"
     ],
     "ans": 0
    }
   ]
  },
  {
   "kind": "video",
   "title": "Cultura de calidad y seguridad alimentaria",
   "desc": "La seguridad alimentaria empieza contigo: qué esperamos de cada persona.",
   "file": "videos/cultura.mp4",
   "area": "",
   "questions": [
    {
     "q": "En Froozz, ¿de quién es responsabilidad la calidad y la seguridad alimentaria?",
     "opts": [
      "Solo del Departamento de Calidad",
      "Solo de la alta dirección",
      "De todos, desde la alta dirección hasta cada operario",
      "De los clientes"
     ],
     "ans": 2
    },
    {
     "q": "¿Qué reglamento europeo regula la cultura de seguridad alimentaria?",
     "opts": [
      "Reglamento (UE) Nº 382/2021",
      "Reglamento (UE) 2016/679 (protección de datos)",
      "Reglamento (UE) 1169/2011",
      "Ninguno, es voluntaria"
     ],
     "ans": 0
    },
    {
     "q": "Si detectas una incidencia, una duda o un comportamiento inseguro, ¿qué se espera de ti?",
     "opts": [
      "Esperar a que otra persona lo vea",
      "Informar de inmediato y sin miedo",
      "Resolverlo con un atajo",
      "Comentarlo al final del mes"
     ],
     "ans": 1
    },
    {
     "q": "¿Cómo deben seguirse los procedimientos establecidos?",
     "opts": [
      "Saltándolos si hay prisa",
      "Solo cuando hay auditoría",
      "Sin atajos ni excepciones",
      "Como cada persona prefiera"
     ],
     "ans": 2
    },
    {
     "q": "¿Cada cuánto se hace la encuesta anónima sobre la cultura de calidad e inocuidad?",
     "opts": [
      "Cada semana",
      "Cada año",
      "Solo al entrar en la empresa",
      "Nunca"
     ],
     "ans": 1
    }
   ]
  },
  {
   "kind": "video",
   "title": "Normas de higiene",
   "desc": "Higiene personal, lavado de manos, guantes, heridas, residuos, plagas y prohibiciones.",
   "file": "videos/higiene.mp4",
   "area": "",
   "questions": [
    {
     "q": "¿Cómo deben llevarse las uñas en la fábrica?",
     "opts": [
      "Cortas, limpias y sin pintar; no se permiten uñas postizas",
      "Largas, siempre que estén limpias",
      "Pintadas solo con esmalte transparente",
      "Postizas, si están bien pegadas"
     ],
     "ans": 0
    },
    {
     "q": "¿Por qué es imprescindible secarse bien las manos después de lavarlas?",
     "opts": [
      "Porque la humedad puede afectar a la calidad del chocolate",
      "Para ahorrar jabón",
      "Porque lo pide el cliente",
      "No es necesario secarlas"
     ],
     "ans": 0
    },
    {
     "q": "Aunque no estén sucios ni rotos, ¿cada cuánto hay que cambiar los guantes de nitrilo?",
     "opts": [
      "Una vez por turno",
      "Cada 4 horas",
      "Cada 90 minutos de uso continuo",
      "Solo cuando se rompen"
     ],
     "ans": 2
    },
    {
     "q": "Si tienes una herida o un corte en la mano, ¿cómo debes cubrirlo?",
     "opts": [
      "Con una tirita normal",
      "Con una tirita detectable y un guante de nitrilo, y devuelves la tirita al responsable al acabar el turno",
      "Con cinta adhesiva",
      "No hace falta cubrirla"
     ],
     "ans": 1
    },
    {
     "q": "¿Para qué se usan los cubos rojos?",
     "opts": [
      "Para dosificar fruta",
      "Para producto a reprocesar",
      "Para guardar herramientas",
      "Para la merma"
     ],
     "ans": 3
    }
   ]
  },
  {
   "kind": "video",
   "title": "Uniformidad y vestuarios",
   "desc": "Cómo vestir el uniforme, cuándo recoger y desechar la ropa y cómo usar el vestuario y las taquillas.",
   "file": "videos/uniformidad.mp4",
   "area": "",
   "questions": [
    {
     "q": "¿En qué orden hay que ponerse el uniforme?",
     "opts": [
      "Cofia o balaclava (y cubrebarba), camiseta, pantalón y calzado",
      "Calzado, pantalón, camiseta y cofia",
      "Camiseta, calzado, cofia y pantalón",
      "Da igual el orden"
     ],
     "ans": 0
    },
    {
     "q": "¿Cuándo se recoge la ropa de trabajo limpia para la semana siguiente?",
     "opts": [
      "Cada lunes al empezar el turno",
      "Todos los martes al finalizar el turno",
      "El primer día de cada mes",
      "Cuando cada uno lo necesite"
     ],
     "ans": 1
    },
    {
     "q": "¿Se puede salir al exterior con el uniforme de trabajo?",
     "opts": [
      "Sí, si es solo un momento",
      "Sí, con una chaqueta encima",
      "No, hay que cambiarse a la ropa de calle",
      "Solo en verano"
     ],
     "ans": 2
    },
    {
     "q": "¿Quién tiene que llevar cubrebarba?",
     "opts": [
      "Todas las personas con barba, de fábrica o de oficina",
      "Solo el personal de high care",
      "Solo quien tenga la barba larga",
      "Nadie, es opcional"
     ],
     "ans": 0
    },
    {
     "q": "¿Dónde se guarda la comida?",
     "opts": [
      "En la taquilla superior, con la ropa limpia",
      "En la taquilla inferior, con los objetos personales",
      "En el puesto de trabajo",
      "En ningún sitio de esos: la comida va a la nevera"
     ],
     "ans": 3
    }
   ]
  },
  {
   "kind": "video",
   "title": "Acceso a las zonas high care",
   "desc": "Qué son las zonas high care, por dónde se entra y en qué orden se colocan los EPIs.",
   "file": "videos/high-care.mp4",
   "area": "",
   "questions": [
    {
     "q": "¿Por dónde deben acceder las personas a las zonas high care?",
     "opts": [
      "Por los SAS de doble puerta",
      "Por los pasos sanitarios",
      "Por cualquier puerta que esté abierta",
      "Por la zona de carga"
     ],
     "ans": 1
    },
    {
     "q": "En el SAS de materiales, ¿pueden estar abiertas a la vez la puerta del pasillo y la de high care?",
     "opts": [
      "No, nunca pueden estar abiertas a la vez",
      "Sí, si hay prisa",
      "Sí, durante un minuto como máximo",
      "Solo al entrar tanques de chocolate"
     ],
     "ans": 0
    },
    {
     "q": "En la zona de paso hacia high care, ¿qué es lo primero que se hace?",
     "opts": [
      "Ponerse la mascarilla",
      "Ponerse la segunda bata desechable",
      "Desinfectarse las manos y los zapatos",
      "Ponerse los manguitos"
     ],
     "ans": 2
    },
    {
     "q": "Si ves a alguien dentro de high care sin las protecciones establecidas, ¿qué debes hacer?",
     "opts": [
      "Avisar de inmediato al Departamento de Calidad",
      "Nada, no es asunto tuyo",
      "Esperar al final del turno",
      "Comentarlo solo con compañeros"
     ],
     "ans": 0
    },
    {
     "q": "¿Se puede entrar con cartón o madera en la zona high care?",
     "opts": [
      "Sí, si está limpio",
      "No, no se puede entrar cartón ni madera en high care",
      "Solo cartón",
      "Solo madera de palets"
     ],
     "ans": 1
    }
   ]
  },
  {
   "kind": "video",
   "title": "Limpieza y desinfección",
   "desc": "Productos químicos, colores de los útiles, pasos de la limpieza, registros y derrames.",
   "file": "videos/limpieza.mp4",
   "area": "",
   "questions": [
    {
     "q": "¿Qué color de útiles de limpieza se usa en high care?",
     "opts": [
      "Rojo",
      "Verde",
      "Azul",
      "El que esté libre"
     ],
     "ans": 2
    },
    {
     "q": "Tras aplicar el producto de limpieza y dejarlo actuar, ¿cuál es el paso siguiente?",
     "opts": [
      "Desinfectar directamente",
      "Aclarar con agua",
      "Secar con papel",
      "Empezar a producir"
     ],
     "ans": 1
    },
    {
     "q": "¿Se pueden mezclar productos químicos de limpieza?",
     "opts": [
      "Sí, si son de la misma marca",
      "Sí, para que limpien más",
      "No, nunca",
      "Solo con agua caliente"
     ],
     "ans": 2
    },
    {
     "q": "¿Por qué no se deben apilar los bowls mojados?",
     "opts": [
      "Porque se rayan",
      "Porque el agua atrapada favorece los microbios",
      "Porque ocupan más",
      "No pasa nada si se apilan"
     ],
     "ans": 1
    },
    {
     "q": "Si un cepillo está gastado, ¿qué haces?",
     "opts": [
      "Lo sigues usando hasta que se rompa",
      "Lo tiras y avisas a Calidad",
      "Lo guardas para otra zona",
      "Le cortas las cerdas sueltas"
     ],
     "ans": 1
    },
    {
     "q": "Ante un derrame o una rotura, ¿qué es lo primero que haces?",
     "opts": [
      "Acordonar la zona",
      "Seguir trabajando",
      "Limpiarlo al final del turno",
      "Avisar al terminar la semana"
     ],
     "ans": 0
    }
   ]
  },
  {
   "kind": "video",
   "title": "Manipulación de alérgenos",
   "desc": "Qué alérgenos tenemos, cómo evitar la contaminación cruzada y normas para el personal.",
   "file": "videos/alergenos.mp4",
   "area": "",
   "questions": [
    {
     "q": "¿Qué alérgeno está presente en los tres chocolates que usamos?",
     "opts": [
      "Gluten",
      "Huevo",
      "Soja",
      "Sésamo"
     ],
     "ans": 2
    },
    {
     "q": "Si hay que trabajar con y sin alérgenos el mismo día, ¿qué se hace primero?",
     "opts": [
      "Lo que lleva alérgenos",
      "Lo que no lleva alérgenos",
      "Da igual el orden",
      "Lo que tenga más pedido"
     ],
     "ans": 1
    },
    {
     "q": "¿Se pueden traer frutos secos a la fábrica?",
     "opts": [
      "Sí, para el descanso",
      "Sí, si están envasados",
      "No, está prohibido",
      "Solo en la taquilla"
     ],
     "ans": 2
    },
    {
     "q": "¿Cómo aparecen los alérgenos en la etiqueta?",
     "opts": [
      "En letra pequeña al final",
      "En negrita, también las trazas",
      "Solo con un símbolo",
      "No aparecen"
     ],
     "ans": 1
    },
    {
     "q": "¿Para qué sirve la bata exclusiva del comedor?",
     "opts": [
      "Para no pasar frío",
      "Para no traer migas con gluten a producción",
      "Para distinguir los turnos",
      "No hay bata para el comedor"
     ],
     "ans": 1
    },
    {
     "q": "¿Hace falta mucha cantidad de un alérgeno para provocar una reacción?",
     "opts": [
      "Sí, solo cantidades grandes",
      "No: una traza mínima basta",
      "Depende del día",
      "Solo si se come en ayunas"
     ],
     "ans": 1
    }
   ]
  },
  {
   "kind": "video",
   "title": "Producto no conforme",
   "desc": "Qué hacer si algo no está bien: separar, avisar, acotar y bloquear.",
   "file": "videos/no-conforme.mp4",
   "area": "",
   "questions": [
    {
     "q": "Ante la duda sobre si un producto es conforme, ¿qué se hace?",
     "opts": [
      "Se sigue produciendo",
      "Se bloquea",
      "Se tira",
      "Se envía al cliente"
     ],
     "ans": 1
    },
    {
     "q": "¿Quién puede liberar un producto bloqueado?",
     "opts": [
      "Cualquier operario",
      "El carretillero",
      "Solo Calidad y la Dirección de Producción e I+D",
      "El cliente"
     ],
     "ans": 2
    },
    {
     "q": "¿Cómo se identifica un producto bloqueado?",
     "opts": [
      "No hace falta identificarlo",
      "Con un cartel visible: fecha, hora, cantidad, lote y motivo",
      "Con un rotulador en la caja",
      "Se avisa de palabra"
     ],
     "ans": 1
    },
    {
     "q": "¿Qué es lo primero si detectas un producto no conforme?",
     "opts": [
      "Separarlo del resto",
      "Mezclarlo con producto bueno",
      "Tirarlo a la basura sin avisar",
      "Enviarlo a envasado"
     ],
     "ans": 0
    },
    {
     "q": "Si hay dudas sobre desde cuándo ocurre el problema, ¿qué se hace con el rango?",
     "opts": [
      "Se reduce",
      "Se amplía",
      "Se ignora",
      "Se elige al azar"
     ],
     "ans": 1
    },
    {
     "q": "En la pesadora, ¿qué se hace con los envases rechazados?",
     "opts": [
      "Se tiran",
      "Se vuelven a pesar de uno en uno",
      "Se envasan igualmente",
      "Se guardan sin revisar"
     ],
     "ans": 1
    }
   ]
  },
  {
   "kind": "video",
   "title": "Food defense y fraude alimentario",
   "desc": "Proteger el producto de daños intencionados y reconocer las señales de fraude.",
   "file": "videos/food-defense.mp4",
   "area": "",
   "questions": [
    {
     "q": "¿Qué es el food defense?",
     "opts": [
      "Evitar la contaminación accidental",
      "Proteger el producto de daños hechos a propósito",
      "Un tipo de limpieza",
      "Un control de temperatura"
     ],
     "ans": 1
    },
    {
     "q": "¿Se puede llevar el móvil o medicamentos a las zonas de proceso?",
     "opts": [
      "Sí, en el bolsillo",
      "No, está prohibido",
      "Solo el móvil",
      "Solo los medicamentos"
     ],
     "ans": 1
    },
    {
     "q": "¿Qué es el fraude alimentario?",
     "opts": [
      "Un error de etiquetado sin querer",
      "Engañar con un alimento para obtener un beneficio económico",
      "Un alimento caducado",
      "Una alergia alimentaria"
     ],
     "ans": 1
    },
    {
     "q": "Si en recepción el albarán, la etiqueta o el lote no coinciden, ¿qué haces?",
     "opts": [
      "Lo usas igualmente",
      "Avisas a Calidad (y si no está, a Producción)",
      "Lo devuelves sin decir nada",
      "Cambias la etiqueta"
     ],
     "ans": 1
    },
    {
     "q": "¿Cómo deben estar las visitas en la fábrica?",
     "opts": [
      "Solas, si conocen el camino",
      "Registradas, identificadas y siempre acompañadas",
      "Sin identificar",
      "Solo en la oficina, sin registro"
     ],
     "ans": 1
    },
    {
     "q": "¿Cómo se guardan los productos químicos que no se están usando?",
     "opts": [
      "En cualquier estantería",
      "Identificados y bajo llave",
      "Junto a la línea",
      "En la taquilla personal"
     ],
     "ans": 1
    }
   ]
  },
  {
   "kind": "video",
   "title": "IT del puesto: chocolatero (IT-18)",
   "desc": "Fundición de coberturas, identificación, registro y traslado de tanques.",
   "file": "videos/it-chocolatero.mp4",
  "doc": "docs/IT-18-chocolatero.pdf",
   "area": "Chocolatero",
   "questions": [
    {
     "q": "¿A qué temperatura se funde el chocolate y a cuál se almacena?",
     "opts": [
      "Se funde a 40 ºC y se almacena a 20 ºC",
      "Se funde a 70 ºC y se almacena a 60 ºC",
      "Se funde a 55 ºC y se almacena entre 45 y 50 ºC",
      "Se funde a 35 ºC y se almacena a 12 ºC"
     ],
     "ans": 2
    },
    {
     "q": "Si el operario de fundición tiene que entrar al área de bañado, ¿por dónde accede?",
     "opts": [
      "Solo por el vado sanitario, nunca por el SAS",
      "Por el SAS, junto con el tanque",
      "Por cualquier puerta de la sala",
      "No puede entrar nunca"
     ],
     "ans": 0
    },
    {
     "q": "Después de manipular grasa de coco o PGPR, ¿qué haces con los guantes?",
     "opts": [
      "Lavarlos y seguir usando los mismos",
      "Desecharlos de inmediato para no ensuciar las superficies con grasa",
      "Esperar al final del turno para cambiarlos",
      "Secarlos con papel"
     ],
     "ans": 1
    }
   ]
  },
  {
   "kind": "video",
   "title": "IT del puesto: bañado (IT-19)",
   "desc": "Organización y control de las actividades de bañado.",
   "file": "videos/it-banado.mp4",
  "doc": "docs/IT-19-banado.pdf",
   "area": "Bañado",
   "questions": [
    {
     "q": "¿Cuál es la temperatura de consigna de la sala de bañado?",
     "opts": [
      "35 ºC",
      "40 ºC",
      "20 ºC",
      "12 ºC"
     ],
     "ans": 3
    },
    {
     "q": "Al principio de línea, ¿qué haces con la fruta que no cumple los ECV?",
     "opts": [
      "Se aparta y se echa al cubo rojo de merma",
      "Se baña igualmente",
      "Se guarda en el arcón para más tarde",
      "Se devuelve al almacén"
     ],
     "ans": 0
    },
    {
     "q": "¿Hasta cuántos kilos de producto se pesan en cada tacho al final de línea?",
     "opts": [
      "5 kg",
      "8 kg",
      "10 kg",
      "15 kg"
     ],
     "ans": 2
    }
   ]
  },
  {
   "kind": "video",
   "title": "IT del puesto: envasado (IT-20)",
   "desc": "Envasado y etiquetado del producto terminado.",
   "file": "videos/it-envasado.mp4",
  "doc": "docs/IT-20-envasado.pdf",
   "area": "Envasado",
   "questions": [
    {
     "q": "En formato PAPER CUP, ¿cómo se colocan los envases junto a la línea?",
     "opts": [
      "Boca arriba, para llenarlos más rápido",
      "Boca abajo hasta el momento de dosificar, para evitar cuerpos extraños",
      "Dentro de su caja de cartón",
      "Apilados sin envoltorio sobre la mesa"
     ],
     "ans": 1
    },
    {
     "q": "¿Cuántos tachos se pueden volcar como máximo a la vez en la tolva?",
     "opts": [
      "Dos",
      "Uno",
      "Cuatro",
      "Todos los que quepan"
     ],
     "ans": 0
    },
    {
     "q": "¿Qué fecha de consumo preferente se programa en la loteadora?",
     "opts": [
      "12 meses desde la fecha de envasado",
      "El final del mes en curso más 12 meses",
      "18 meses desde la fecha de bañado",
      "El final del mes en curso más 24 meses"
     ],
     "ans": 3
    }
   ]
  },
  {
   "kind": "video",
   "title": "IT del puesto: almacén (IT-26)",
   "desc": "Almacenamiento en almacenes y cámaras: temperatura, trazabilidad y FEFO.",
   "file": "videos/it-almacen.mp4",
  "doc": "docs/IT-26-almacen.pdf",
   "area": "Almacén",
   "questions": [
    {
     "q": "¿A qué temperatura deben estar las cámaras de congelación?",
     "opts": [
      "Entre 0 y 4 ºC",
      "A −18 ºC o menos",
      "A −10 ºC",
      "A temperatura ambiente"
     ],
     "ans": 1
    },
    {
     "q": "¿En qué orden sale la mercancía del almacén?",
     "opts": [
      "Primero lo último que entró",
      "Por orden alfabético",
      "FEFO: primero lo que antes caduca",
      "Lo que esté más cerca de la puerta"
     ],
     "ans": 2
    },
    {
     "q": "Si llega mercancía en mal estado (palet roto, sucio o mojado), ¿qué haces?",
     "opts": [
      "Se aparta, se identifica como no conforme y se avisa a Calidad",
      "Se almacena igualmente en el rack",
      "Se devuelve al camión sin avisar",
      "Se tira directamente"
     ],
     "ans": 0
    }
   ]
  }
 ]
};
