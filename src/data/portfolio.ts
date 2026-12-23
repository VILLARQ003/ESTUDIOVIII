export type Language = 'es' | 'en';

export interface BilingualText {
  es: string;
  en: string;
}

export type WorkTypologyKey = 'all' | 'residential' | 'commercial' | 'mixed' | 'industrial';
export type WorkStatusKey = 'completed' | 'construction' | 'executive';

export interface ProjectArea {
  id: string;
  title: BilingualText;
  category: BilingualText;
  description: BilingualText;
  image: string;
  imageAlt: BilingualText;
  stageFit?: 'cover' | 'contain';
}

export interface ProjectMonographDetail {
  subtitle?: BilingualText;
  coordinates?: string;
  concept?: {
    tag: BilingualText;
    headline: BilingualText;
    description: BilingualText;
  };
  researchInsight?: {
    tag: BilingualText;
    headline: BilingualText;
    description: BilingualText;
  };
  programZones?: Array<{
    code: string;
    name: BilingualText;
    detail: BilingualText;
  }>;
  siteMetrics?: Array<{
    label: BilingualText;
    value: string;
    note?: BilingualText;
  }>;
}

export interface ProjectExecutivePlans {
  label: BilingualText;
  url: string;
  note?: BilingualText;
}

export interface FeaturedProject {
  id: string;
  title: string;
  location: string;
  year: number;
  areaSqm: string;
  typologyKey: Exclude<WorkTypologyKey, 'all'>;
  typology: BilingualText;
  status: BilingualText;
  summary: BilingualText;
  narrative: BilingualText;
  climateStrategy: BilingualText;
  materials: BilingualText;
  structuralSystem: BilingualText;
  image: string;
  imageAlt: BilingualText;
  aspectClass?: string;
  areas?: ProjectArea[];
  monograph?: ProjectMonographDetail;
  executivePlans?: ProjectExecutivePlans | ProjectExecutivePlans[];
}

export interface ArchiveWork {
  id: string;
  name: string;
  location: string;
  typologyKey: Exclude<WorkTypologyKey, 'all'>;
  typology: BilingualText;
  statusKey: WorkStatusKey;
  status: BilingualText;
  areaSqm: string;
  year: number;
  technicalBrief: BilingualText;
  deliverables: BilingualText;
  featuredProjectId?: string;
}

export const STUDIO_CONFIG = {
  brandName: 'ESTUDIO • VII.I.',
  architectName: 'ESTUDIO • VII.I.',
  // Replace with your 10-digit Monterrey number prefixed by Mexico country code 52 (no spaces or +)
  whatsappNumber: '528116072702',
  whatsappDisplay: '+52 (81) 1607 2702',
  email: 'estudioVIII@gmail.com',
  locationShort: 'Monterrey, N.L., México',
  coordinates: '25.6866° N, 100.3161° W',
  address: {
    es: 'Monterrey, N.L., México',
    en: 'Monterrey, N.L., Mexico',
  },
  hours: {
    es: 'Lunes a Viernes · 9:00 – 18:30 CST',
    en: 'Monday to Friday · 9:00 AM – 6:30 PM CST',
  },
} as const;

export const HERO_SHOWCASE: FeaturedProject = {
  id: 'umbra',
  title: 'UMBRA',
  location: 'Valle Oriente, Monterrey, N.L.',
  year: 2026,
  areaSqm: '10,911.70 m²',
  typologyKey: 'commercial',
  typology: { es: 'Salud Mental / Comunitario', en: 'Mental Health / Community' },
  status: { es: 'Proyecto integral', en: 'Integral project' },
  summary: {
    es: 'Centro integral eco-brutalista para la salud mental y el bienestar comunitario en Zona Valle Oriente, concebido desde la metáfora del cuarzo y respaldado por investigación de percepción espacial.',
    en: 'Eco-brutalist integral center for mental health and community well-being in Valle Oriente, conceived around the quartz transformation metaphor and grounded in spatial perception research.',
  },
  narrative: {
    es: 'UMBRA responde a la creciente demanda de espacios accesibles y dignos para la prevención, atención y acompañamiento psicológico y emocional en Monterrey. Implantado en un predio de 10,911.70 m² en Zona Valle Oriente (entre Av. Lázaro Cárdenas, Av. Frida Kahlo y Av. Humberto Junco), el conjunto articula cuatro núcleos —Clínica, Foro, Talleres y Residencias— en torno a un vestíbulo arbolado. Su arquitectura eco-brutalista busca reducir estigmas y validar la función terapéutica a través de la luz natural, la calma material y la calidad estética.',
    en: 'UMBRA addresses the growing demand for accessible, dignified spaces for psychological and emotional prevention, care, and support in Monterrey. Set on a 10,911.70 m² site in Valle Oriente (framed by Av. Lázaro Cárdenas, Av. Frida Kahlo, and Av. Humberto Junco), the complex organizes four core wings—Clinic, Forum, Workshops, and Residences—around a tree-filled atrium. Its eco-brutalist architecture works to reduce stigma and validate therapeutic efficacy through natural light, material serenity, and spatial beauty.',
  },
  climateStrategy: {
    es: 'Orientación y patios interiores calibrados con los vientos reinantes y dominantes de Valle Oriente, envolvente metálica perforada que tamiza la luz natural y 2,727.93 m² de área verde (CAAV 0.25) para confort térmico y acústico.',
    en: 'Courtyards and orientation calibrated to prevailing and dominant Valle Oriente winds, a perforated metallic envelope diffusing daylight, and 2,727.93 m² of green space (CAAV 0.25) for thermal and acoustic serenity.',
  },
  materials: {
    es: 'Lenguaje eco-brutalista en concreto arquitectónico sobrio, panel metálico perforado retroiluminado, madera cálida acústica, vidrio templado de piso a techo y paisajismo sensorial.',
    en: 'Eco-brutalist palette pairing calm architectural concrete, backlit perforated metal screens, warm acoustic timber, full-height glazing, and sensory landscaping.',
  },
  structuralSystem: {
    es: 'Marcos híbridos de acero y losas de concreto postensado con núcleo central escultórico que liberan plantas flexibles y accesibilidad universal en Clínica, Foro, Talleres y Residencias.',
    en: 'Hybrid steel frames and post-tensioned concrete slabs anchored by a sculptural central core, delivering barrier-free flexible floorplates across Clinic, Forum, Workshops, and Residences.',
  },
  monograph: {
    subtitle: {
      es: 'Centro Integral para la Salud Mental y Bienestar Comunitario',
      en: 'Integral Center for Mental Health & Community Well-Being',
    },
    coordinates: 'Zona Valle Oriente · 25.6491° N, 100.3270° W',
    concept: {
      tag: {
        es: 'Concepto · Eco-Brutalismo',
        en: 'Concept · Eco-Brutalism',
      },
      headline: {
        es: 'La transformación del cuarzo hacia la pureza interior',
        en: 'The transformation of quartz toward inner purity',
      },
      description: {
        es: 'Optando por una sobriedad que transmite paz y pureza, el proyecto sigue el proceso de transformación de un cuarzo desde su corteza mineral hasta la claridad de su interior, acompañando la transición espiritual y emocional de los pacientes y de la comunidad hacia una vida plena y estable.',
        en: 'Guided by a restrained eco-brutalist language that evokes calm and clarity, the architecture mirrors the transformation of raw quartz into a luminous crystal core—accompanying patients and visitors in their emotional and spiritual transition toward balance.',
      },
    },
    researchInsight: {
      tag: {
        es: 'Investigación · Matriz de Correlación de Kendall',
        en: 'Research · Kendall Correlation Matrix',
      },
      headline: {
        es: 'La estética como condición terapéutica',
        en: 'Aesthetics as a therapeutic condition',
      },
      description: {
        es: 'El análisis de percepciones en exterior e interior demostró que la belleza y la calidad espacial no son un adorno superficial, sino un requisito funcional: los usuarios no perciben un espacio como terapéutico si es frío o descuidado. La amabilidad espacial, la iluminación natural y las áreas comunes vivas validan directamente la eficacia del cuidado.',
        en: 'Exterior and interior perception analysis revealed that spatial beauty is not superficial ornament but a functional requirement: users do not perceive a cold or neglected setting as therapeutic. Spatial warmth, daylighting, and welcoming common areas directly validate care effectiveness.',
      },
    },
    programZones: [
      {
        code: '01',
        name: { es: 'Clínica', en: 'Clinic' },
        detail: {
          es: 'Consultorios terapéuticos y atención psicológica en entorno íntimo y acústico.',
          en: 'Therapy suites and psychological care in an intimate, acoustically calm setting.',
        },
      },
      {
        code: '02',
        name: { es: 'Foro', en: 'Forum' },
        detail: {
          es: 'Auditorio comunitario para conferencias, prevención y cultura de cuidado.',
          en: 'Community auditorium for talks, prevention programs, and open dialogue.',
        },
      },
      {
        code: '03',
        name: { es: 'Talleres', en: 'Workshops' },
        detail: {
          es: 'Salón de música, terapia artística y expresión corporal a doble altura.',
          en: 'Double-height music therapy, expressive arts, and movement studios.',
        },
      },
      {
        code: '04',
        name: { es: 'Residencias', en: 'Residences' },
        detail: {
          es: 'Habitaciones de estancia temporal diseñadas para el descanso y acompañamiento.',
          en: 'Supported temporary care suites designed for rest and recovery.',
        },
      },
    ],
    siteMetrics: [
      {
        label: { es: 'Superficie de terreno', en: 'Site area' },
        value: '10,911.70 m²',
        note: { es: 'Frente 52.11 m · Fondo 135.24 m', en: '52.11 m front · 135.24 m depth' },
      },
      {
        label: { es: 'COS (0.70)', en: 'Footprint COS (0.70)' },
        value: '7,638.19 m²',
        note: { es: 'Coeficiente de ocupación', en: 'Site coverage allowance' },
      },
      {
        label: { es: 'CUS (5.0)', en: 'FAR / CUS (5.0)' },
        value: '54,558.5 m²',
        note: { es: 'Polígono de actuación', en: 'Urban development polygon' },
      },
      {
        label: { es: 'CAAV (0.25)', en: 'Green area CAAV (0.25)' },
        value: '2,727.93 m²',
        note: { es: 'Áreas verdes y patios', en: 'Vegetated courts & gardens' },
      },
    ],
  },
  image: '/assets/umbra/umbra_exterior.webp',
  imageAlt: {
    es: 'Vista exterior al atardecer de UMBRA, centro comunitario de bienestar psicológico y emocional',
    en: 'Twilight exterior view of UMBRA, community center for psychological and emotional well-being',
  },
  executivePlans: {
    label: {
      es: 'Planos ejecutivos',
      en: 'Executive drawings',
    },
    url: '/assets/umbra/Planos_Ejecutivos_UMBRA.pdf',
    note: {
      es: '57 láminas · PDF',
      en: '57 sheets · PDF',
    },
  },
  areas: [
    {
      id: 'umbra-exterior',
      title: {
        es: 'Acceso y Fachada Exterior',
        en: 'Exterior & Main Approach',
      },
      category: {
        es: 'Envolvente urbana',
        en: 'Urban envelope',
      },
      description: {
        es: 'Fachada de paneles metálicos perforados retroiluminados que tamizan la luz, acompañada de plaza arbolada y acceso peatonal universal.',
        en: 'Backlit perforated metal facade panels filtering daylight, framed by a tree-lined plaza and universally accessible pedestrian approach.',
      },
      image: '/assets/umbra/umbra_exterior.webp',
      imageAlt: {
        es: 'Fachada exterior al atardecer de UMBRA con paneles metálicos perforados y plaza de acceso',
        en: 'Twilight exterior facade of UMBRA with perforated metal panels and arrival plaza',
      },
    },
    {
      id: 'umbra-lobby',
      title: {
        es: 'Lobby y Recepción',
        en: 'Main Lobby & Reception',
      },
      category: {
        es: 'Bienvenida y distribución',
        en: 'Arrival & circulation',
      },
      description: {
        es: 'Vestíbulo central de luz difusa articulado en torno a un patio interior arbolado, columna escultórica orgánica y zonas de estancia accesibles.',
        en: 'Daylit central atrium organized around a glazed tree courtyard, sculptural organic column, and barrier-free waiting lounges.',
      },
      image: '/assets/umbra/umbra_lobby.webp',
      imageAlt: {
        es: 'Lobby principal de UMBRA con recepción central, columna orgánica y patio interior arbolado',
        en: 'UMBRA main lobby with central reception desk, organic column, and glazed interior tree court',
      },
    },
    {
      id: 'umbra-consultorio',
      title: {
        es: 'Consultorio Terapéutico',
        en: 'Therapy Consultation Room',
      },
      category: {
        es: 'Atención psicológica',
        en: 'Psychological care',
      },
      description: {
        es: 'Espacio íntimo de acompañamiento emocional con muros acústicos texturizados, lambrín de madera, iluminación cálida indirecta y zona de diálogo.',
        en: 'Intimate counseling suite featuring acoustic textured walls, timber slat accenting, warm indirect lighting, and a quiet sunlit seating alcove.',
      },
      image: '/assets/umbra/umbra_consultorio.webp',
      imageAlt: {
        es: 'Consultorio terapéutico de UMBRA con escritorio de madera, muros acústicos e iluminación cálida',
        en: 'UMBRA therapy consultation room with timber desk, acoustic walls, and warm lighting',
      },
    },
    {
      id: 'umbra-foro',
      title: {
        es: 'Foro Integral',
        en: 'Integral Forum & Auditorium',
      },
      category: {
        es: 'Formación y comunidad',
        en: 'Education & community',
      },
      description: {
        es: 'Salón comunitario para conferencias, talleres y encuentros educativos con paneles acústicos de madera clara, cortinaje traslúcido e iluminación natural perimetral.',
        en: 'Community hall for talks, workshops, and educational gatherings with light wood acoustic panels, sheer drapery, and perimeter daylight.',
      },
      image: '/assets/umbra/umbra_foro_final.webp',
      imageAlt: {
        es: 'Foro Integral de UMBRA con auditorio flexible, paneles de madera clara y ventanales de piso a techo',
        en: 'UMBRA Integral Forum with flexible seating, light wood acoustic panels, and floor-to-ceiling glazing',
      },
    },
    {
      id: 'umbra-salon-musica',
      title: {
        es: 'Salón de Música y Expresión',
        en: 'Music & Expression Hall',
      },
      category: {
        es: 'Terapia artística',
        en: 'Expressive therapy',
      },
      description: {
        es: 'Espacio a doble altura para musicoterapia y expresión corporal, envuelto por celosías perforadas que filtran la luz y bancas perimetrales de madera.',
        en: 'Double-height hall for music therapy and movement, wrapped in perforated screens that diffuse daylight alongside perimeter timber bench seating.',
      },
      image: '/assets/umbra/umbra_salon_musica_final_v2.webp',
      imageAlt: {
        es: 'Salón de música y expresión de UMBRA a doble altura con celosía perforada, piano y bancas de madera',
        en: 'Double-height music and expression hall at UMBRA with perforated screens, grand piano, and timber benches',
      },
    },
    {
      id: 'umbra-cuarto',
      title: {
        es: 'Habitación de Estancia',
        en: 'Residential Care Suite',
      },
      category: {
        es: 'Descanso y acompañamiento',
        en: 'Rest & supported stay',
      },
      description: {
        es: 'Módulo habitacional de estancia temporal con carpintería integral en madera y acero negro, iluminación indirecta serena y ventanal con luz natural.',
        en: 'Temporary care suite with integrated timber and blackened steel millwork, calm indirect lighting, and full-height daylight glazing.',
      },
      image: '/assets/umbra/umbra_cuarto_final.webp',
      imageAlt: {
        es: 'Habitación de estancia de UMBRA con literas integradas en madera, clóset acristalado e iluminación cálida',
        en: 'UMBRA residential care suite with built-in timber bunks, glazed wardrobe, and warm indirect lighting',
      },
    },
    {
      id: 'umbra-plan-sitio',
      title: {
        es: 'Planta de Sitio y Conjunto',
        en: 'Site & Master Plan',
      },
      category: {
        es: 'Planimetría · Implantación',
        en: 'Drawings · Site plan',
      },
      description: {
        es: 'Implantación general en Valle Oriente que articula los cuatro cuerpos del edificio alrededor del patio circular central, áreas verdes, estacionamiento exterior y puente peatonal de acceso.',
        en: 'Overall Valle Oriente site plan organizing the four architectural wings around the circular central courtyard, green grounds, surface parking, and pedestrian access bridge.',
      },
      image: '/assets/umbra/plan_sitio.webp',
      imageAlt: {
        es: 'Plano arquitectónico de sitio y conjunto de UMBRA con patio central, áreas verdes y accesos',
        en: 'Architectural site and master plan of UMBRA showing central courtyard, gardens, and site access',
      },
      stageFit: 'contain',
    },
    {
      id: 'umbra-plan-planta-baja',
      title: {
        es: 'Planta Baja Arquitectónica',
        en: 'Ground Floor Plan',
      },
      category: {
        es: 'Planimetría · Nivel 01',
        en: 'Drawings · Level 01',
      },
      description: {
        es: 'Distribución de planta baja en torno al vestíbulo arbolado central, vinculando consultorios de la Clínica, Foro Integral, Talleres y jardines terapéuticos perimetrales.',
        en: 'Ground floor layout organized around the tree-filled central atrium, connecting Clinic consultation rooms, Integral Forum, Workshops, and perimeter therapeutic gardens.',
      },
      image: '/assets/umbra/plan_planta_baja.webp',
      imageAlt: {
        es: 'Plano arquitectónico de planta baja de UMBRA mostrando lobby circular, clínica, foro, talleres y áreas verdes',
        en: 'Architectural ground floor plan of UMBRA showing circular lobby, clinic, forum, workshops, and green courts',
      },
      stageFit: 'contain',
    },
    {
      id: 'umbra-plan-planta-tipo',
      title: {
        es: 'Planta Tipo',
        en: 'Typical Upper Floor Plan',
      },
      category: {
        es: 'Planimetría · Niveles superiores',
        en: 'Drawings · Upper levels',
      },
      description: {
        es: 'Organización de niveles superiores que albergan áreas clínicas especializadas, talleres de expresión y módulos habitacionales de Residencias con vistas hacia el patio central.',
        en: 'Upper level arrangement housing specialized clinical suites, expressive workshops, and Residential Care modules oriented toward the central landscaped court.',
      },
      image: '/assets/umbra/plan_planta_tipo.webp',
      imageAlt: {
        es: 'Plano arquitectónico de planta tipo de UMBRA con zonificación de niveles superiores',
        en: 'Architectural typical upper floor plan of UMBRA',
      },
      stageFit: 'contain',
    },
    {
      id: 'umbra-plan-sotano',
      title: {
        es: 'Planta de Sótano',
        en: 'Basement Level Plan',
      },
      category: {
        es: 'Planimetría · Infraestructura',
        en: 'Drawings · Basement',
      },
      description: {
        es: 'Nivel subterráneo destinado a estacionamiento, circulaciones vehiculares, cuartos técnicos y núcleos verticales de accesibilidad universal que conectan directamente con el vestíbulo.',
        en: 'Subterranean level accommodating parking, vehicular circulation, MEP rooms, and universally accessible vertical cores connecting directly into the central lobby.',
      },
      image: '/assets/umbra/plan_sotano.webp',
      imageAlt: {
        es: 'Plano arquitectónico de sótano de UMBRA con estacionamiento subterráneo y núcleos de elevadores',
        en: 'Architectural basement plan of UMBRA with underground parking and elevator cores',
      },
      stageFit: 'contain',
    },
    {
      id: 'umbra-fachada-frontal',
      title: {
        es: 'Fachada Frontal',
        en: 'Front Elevation',
      },
      category: {
        es: 'Alzados · Expresión formal',
        en: 'Elevations · Formal expression',
      },
      description: {
        es: 'Alzado principal que muestra el ritmo vertical de la envolvente eco-brutalista, el juego volumétrico de los cuatro núcleos, el puente peatonal y la relación con la escala humana.',
        en: 'Primary elevation showcasing the vertical rhythm of the eco-brutalist envelope, volumetric interplay of the four wings, pedestrian bridge, and human-scale approach.',
      },
      image: '/assets/umbra/fachada_frontal.webp',
      imageAlt: {
        es: 'Alzado de fachada frontal de UMBRA con ejes estructurales, vegetación y escala humana',
        en: 'Front architectural elevation of UMBRA with structural gridlines, trees, and human scale',
      },
      stageFit: 'contain',
    },
    {
      id: 'umbra-fachada-lateral',
      title: {
        es: 'Fachada Lateral',
        en: 'Side Elevation',
      },
      category: {
        es: 'Alzados · Envolvente',
        en: 'Elevations · Envelope',
      },
      description: {
        es: 'Alzado lateral que evidencia la modulación de paneles perforados, el control solar pasivo de los vanos acristalados y la integración de la arquitectura con el paisaje arbolado.',
        en: 'Side elevation illustrating the modular perforated facade panels, passive solar shading of glazed openings, and integration with the surrounding tree canopy.',
      },
      image: '/assets/umbra/fachada_lateral.webp',
      imageAlt: {
        es: 'Alzado de fachada lateral de UMBRA con modulación de envolvente y paisaje',
        en: 'Side architectural elevation of UMBRA showing envelope modulation and landscaping',
      },
      stageFit: 'contain',
    },
    {
      id: 'umbra-seccion-longitudinal',
      title: {
        es: 'Sección Longitudinal',
        en: 'Longitudinal Section',
      },
      category: {
        es: 'Cortes · Espacialidad',
        en: 'Sections · Spatiality',
      },
      description: {
        es: 'Corte longitudinal a través del vestíbulo central que revela la columna orgánica escultórica, las dobles alturas, la entrada de luz cenital y la continuidad espacial entre los bloques.',
        en: 'Longitudinal section cutting through the central atrium, revealing the sculptural organic column, double-height volumes, zenithal daylighting, and spatial continuity across wings.',
      },
      image: '/assets/umbra/seccion_longitudinal.webp',
      imageAlt: {
        es: 'Corte arquitectónico longitudinal de UMBRA mostrando la columna orgánica central y niveles interiores',
        en: 'Longitudinal architectural section of UMBRA showing the sculptural central column and interior levels',
      },
      stageFit: 'contain',
    },
    {
      id: 'umbra-seccion-transversal',
      title: {
        es: 'Sección Transversal',
        en: 'Cross Section',
      },
      category: {
        es: 'Cortes · Relación interior-exterior',
        en: 'Sections · Indoor-outdoor relation',
      },
      description: {
        es: 'Corte transversal que detalla la proporción de los espacios terapéuticos, el vínculo con los patios arbolados, el nivel de sótano y el comportamiento bioclimático de la envolvente.',
        en: 'Cross section detailing the proportions of therapeutic spaces, connection to landscaped courtyards, basement level, and bioclimatic behavior of the building envelope.',
      },
      image: '/assets/umbra/seccion_transversal.webp',
      imageAlt: {
        es: 'Corte arquitectónico transversal de UMBRA detallando niveles, patios y estructura',
        en: 'Transverse architectural section of UMBRA detailing levels, courtyards, and structure',
      },
      stageFit: 'contain',
    },
  ],
};

export const ATELIER_IMAGE = {
  src: '/src/assets/images/architect_atelier_monterrey_1796238660368.jpg',
  alt: {
    es: 'Mesa de trabajo del estudio en Monterrey con maqueta arquitectónica de madera y concreto, planos y muestras pétreas',
    en: 'Monterrey studio workbench showing timber and cast concrete architectural scale model, blueprints, and local stone samples',
  },
  caption: {
    es: 'Taller de maquetas y materialidad — Monterrey, N.L.',
    en: 'Scale model & materiality studio — Monterrey, N.L.',
  },
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  HERO_SHOWCASE,
  {
    id: 'uanl-cids',
    title: 'UANL — Centro de Investigación para el Desarrollo Sustentable',
    location: 'San Nicolás de los Garza, N.L.',
    year: 2025,
    areaSqm: '5,200 m²',
    typologyKey: 'mixed',
    typology: {
      es: 'Educativo / Investigación Sustentable',
      en: 'Educational / Sustainable Research',
    },
    status: {
      es: 'Proyecto urbano-arquitectónico',
      en: 'Urban-architectural project',
    },
    summary: {
      es: 'Centro universitario de investigación en desarrollo sustentable y regeneración urbana frente a Ciudad Universitaria UANL, integrando movilidad peatonal, huerto comunitario, arquitectura bioclimática y reactivación comercial.',
      en: 'University sustainable development research center and urban regeneration hub across from UANL Ciudad Universitaria, integrating pedestrian mobility, community gardens, bioclimatic architecture, and commercial reactivation.',
    },
    narrative: {
      es: 'El establecimiento del Centro de Investigación para el Desarrollo Sustentable de la UANL en San Nicolás de los Garza consolida un entorno propicio para la investigación aplicada, la experimentación con nuevos materiales y la divulgación ambiental. El plan maestro articula el edificio principal con Avenida Universidad mediante estrategias de road diets, un macro cruce peatonal con identidad universitaria, micro-paradas bioclimáticas de transporte público, una plaza comercial en arcos de ladrillo, balcones de convivencia y un taller exterior con huerto comunitario.',
      en: 'The UANL Center for Sustainable Development Research in San Nicolás de los Garza establishes a dedicated environment for applied sustainability research, material experimentation, and environmental education. The master plan links the main research facility to Avenida Universidad through road diets, a signature university pedestrian macro-crossing, bioclimatic transit micro-stops, a reactivated brick-arcade commercial plaza, shaded lounge balconies, and an outdoor workshop with a community garden.',
    },
    climateStrategy: {
      es: 'Arquitectura bioclimática con vegetación nativa (cenizo y anacahuita), jardineras colgantes con riego por goteo, aerogeneradores de eje vertical, pérgolas de ladrillo y micro-paradas vegetales que mitigan la isla de calor urbana.',
      en: 'Bioclimatic architecture featuring native flora (cenizo and anacahuita), drip-irrigated hanging planters, vertical-axis wind turbines, brick shade pergolas, and vegetated transit canopies mitigating urban heat island effects.',
    },
    materials: {
      es: 'Paneles de Durock, estructura de madera prensada de alta resistencia, celosías y arcos de ladrillo cerámico, plafones con estructura de aluminio reciclado, aislante térmico reciclado y cancelería acristalada.',
      en: 'Durock cement board panels, high-strength engineered timber framing, ceramic brick arches and screens, recycled aluminum ceiling grids, recycled thermal insulation, and full-height glazing.',
    },
    structuralSystem: {
      es: 'Sistema híbrido de marcos estructurales en concreto y madera prensada de alta resistencia, complementado con cubiertas modulares de ladrillo y acero ligero para zonas exteriores.',
      en: 'Hybrid structural frame combining reinforced concrete and high-strength engineered timber, complemented by modular brick-and-steel shade canopies across outdoor courts.',
    },
    image: '/assets/uanl-cids/exterior_nocturno_final.webp',
    imageAlt: {
      es: 'Vista exterior nocturna de UANL — Centro de Investigación para el Desarrollo Sustentable con plaza de acceso, turbina eólica vertical y pérgolas bioclimáticas',
      en: 'Nocturnal exterior view of UANL — Center for Sustainable Development Research showing the arrival plaza, vertical wind turbine, and bioclimatic canopies',
    },
    areas: [
      {
        id: 'uanl-exterior-nocturno',
        title: {
          es: 'Plaza de Acceso Nocturna',
          en: 'Nocturnal Arrival Plaza',
        },
        category: {
          es: 'Portada y umbral bioclimático',
          en: 'Cover & bioclimatic threshold',
        },
        description: {
          es: 'Explanada principal iluminada al anochecer que integra mobiliario bioclimático con cubierta vegetal, turbina eólica de eje vertical, espejos de agua y fachada acristalada del centro de investigación.',
          en: 'Illuminated twilight arrival plaza integrating vegetated shade seating canopies, a vertical-axis wind turbine, reflecting pools, and the glazed facade of the research center.',
        },
        image: '/assets/uanl-cids/exterior_nocturno_final.webp',
        imageAlt: {
          es: 'Vista exterior nocturna de la plaza principal del Centro de Investigación para el Desarrollo Sustentable UANL',
          en: 'Night exterior view of the main arrival plaza at UANL Sustainable Development Research Center',
        },
      },
      {
        id: 'uanl-analisis-urbano',
        title: {
          es: 'Análisis Urbano y Radios de Influencia',
          en: 'Urban Analysis & Catchment Radii',
        },
        category: {
          es: 'Diagnóstico territorial',
          en: 'Territorial diagnosis',
        },
        description: {
          es: 'Plano de diagnóstico urbano en radios de 200 m, 500 m y 900 m que mapea Ciudad Universitaria UANL, corredores industriales y comerciales, vialidades principales y áreas verdes.',
          en: 'Urban diagnostic plan mapping 200 m, 500 m, and 900 m catchment radii across UANL Ciudad Universitaria, industrial and commercial corridors, primary arterials, and green spaces.',
        },
        image: '/assets/uanl-cids/urbano.webp',
        imageAlt: {
          es: 'Plano de análisis urbano con radios de 200m, 500m y 900m alrededor del sitio junto a Ciudad Universitaria UANL',
          en: 'Urban analysis map with 200m, 500m, and 900m radii around the site beside UANL Ciudad Universitaria',
        },
      },
      {
        id: 'uanl-isometrico',
        title: {
          es: 'Isométrico de Conjunto',
          en: 'Site Axonometric Masterplan',
        },
        category: {
          es: 'Integración urbana UANL',
          en: 'UANL urban integration',
        },
        description: {
          es: 'Vista axonométrica que sintetiza la implantación del conjunto sobre Avenida Universidad, articulando el edificio de investigación, la plaza comercial, el puente peatonal y el tejido verde universitario.',
          en: 'Axonometric overview illustrating the site integration along Avenida Universidad, uniting the research building, brick commercial wing, pedestrian overpass, and university green network.',
        },
        image: '/assets/uanl-cids/isometrico_final.webp',
        imageAlt: {
          es: 'Dibujo isométrico arquitectónico del conjunto UANL sobre Avenida Universidad y su entorno inmediato',
          en: 'Architectural isometric drawing of the UANL complex along Avenida Universidad and its immediate context',
        },
      },
      {
        id: 'uanl-macro-cruce',
        title: {
          es: 'Macro Cruce y Fachada Urbana',
          en: 'Macro-Crossing & Urban Facade',
        },
        category: {
          es: 'Conectividad Av. Universidad',
          en: 'Av. Universidad connectivity',
        },
        description: {
          es: 'Cruce peatonal elevado con intervención gráfica de identidad universitaria que reduce la velocidad vehicular, amplía banquetas y conecta el transporte público con la plaza comercial y el edificio principal.',
          en: 'Elevated pedestrian macro-crossing with university-identity paving graphics that calms traffic, widens sidewalks, and connects transit corridors to the commercial plaza and main building.',
        },
        image: '/assets/uanl-cids/exterior_diurno_final.webp',
        imageAlt: {
          es: 'Perspectiva al atardecer del macro cruce peatonal en Avenida Universidad frente al Centro de Investigación UANL',
          en: 'Dusk perspective of the pedestrian macro-crossing on Avenida Universidad facing the UANL Research Center',
        },
      },
      {
        id: 'uanl-pasillo-central',
        title: {
          es: 'Pasillo Peatonal y Espejo de Agua',
          en: 'Pedestrian Promenade & Water Court',
        },
        category: {
          es: 'Eje de circulación interior',
          en: 'Central circulation spine',
        },
        description: {
          es: 'Recorrido peatonal y ciclista arbolado que articula el volumen en voladizo del centro de investigación con el corredor comercial de arcos de ladrillo, refrescado por canales de agua.',
          en: 'Tree-lined pedestrian and cycling promenade linking the cantilevered research volume with the brick-arched commercial corridor, passively cooled by linear water features.',
        },
        image: '/assets/uanl-cids/pasillo_final.webp',
        imageAlt: {
          es: 'Pasillo peatonal diurno con árboles maduros, espejo de agua, arcos de ladrillo y fachada en voladizo',
          en: 'Daytime pedestrian promenade with mature trees, reflecting pool, brick arches, and cantilevered facade',
        },
      },
      {
        id: 'uanl-balcones',
        title: {
          es: 'Balcones y Terrazas de Estancia',
          en: 'Shaded Balconies & Lounges',
        },
        category: {
          es: 'Convivencia y sombra',
          en: 'Social gathering & shade',
        },
        description: {
          es: 'Terrazas cubiertas con jardineras perimetrales de madera y vegetación ornamental que ofrecen espacios de lectura, encuentro estudiantil y diálogo visual con las celosías de ladrillo.',
          en: 'Covered upper terraces lined with timber planters and ornamental grasses, offering shaded study and gathering lounges overlooking the brick latticework.',
        },
        image: '/assets/uanl-cids/balcones.webp',
        imageAlt: {
          es: 'Terraza techada con salas de estar, jardineras de madera y vista hacia celosías de ladrillo y arbolado',
          en: 'Covered balcony terrace with lounge seating, timber planters, and views toward brick screens and trees',
        },
      },
      {
        id: 'uanl-huerto',
        title: {
          es: 'Huerto Comunitario y Taller Exterior',
          en: 'Community Garden & Outdoor Workshop',
        },
        category: {
          es: 'Cultura ambiental',
          en: 'Environmental culture',
        },
        description: {
          es: 'Espacio productivo y educativo bajo una pérgola escultórica de losas de madera que filtra la luz solar, acompañado de cultivos urbanos y jardineras colgantes en los niveles superiores.',
          en: 'Productive outdoor workshop and community garden beneath a sculptural wooden slab pergola filtering sunlight, paired with hanging planters on the upper research terraces.',
        },
        image: '/assets/uanl-cids/huerto_urbano_final.webp',
        imageAlt: {
          es: 'Huerto comunitario y taller exterior bajo una pérgola escultórica de losas de madera junto al edificio principal',
          en: 'Community garden and outdoor workshop under a sculptural wooden slab pergola beside the main research building',
        },
      },
      {
        id: 'uanl-mobiliario-paradas',
        title: {
          es: 'Micro-Paradas y Mobiliario Urbano',
          en: 'Transit Micro-Stops & Street Furniture',
        },
        category: {
          es: 'Movilidad sustentable',
          en: 'Sustainable mobility',
        },
        description: {
          es: 'Alzado del sistema de espera digna para usuarios del transporte público, conformado por estructuras arboladas con cubierta vegetal colgante y bancas circulares integradas.',
          en: 'Elevation of the public transit waiting system composed of sculptural funnel canopies with hanging greenery and integrated circular seating benches.',
        },
        image: '/assets/uanl-cids/mobiliario_paradas.webp',
        imageAlt: {
          es: 'Alzado arquitectónico de micro-paradas de transporte público con cubierta vegetal y bancas circulares',
          en: 'Architectural elevation of public transit micro-stops with green canopies and circular benches',
        },
      },
      {
        id: 'uanl-comercio',
        title: {
          es: 'Reactivación de Plaza Comercial',
          en: 'Commercial Plaza Reactivation',
        },
        category: {
          es: 'Vínculo estudiantil',
          en: 'Student community link',
        },
        description: {
          es: 'Alzado ilustrado del pabellón comercial en ladrillo aparente que enmarca áreas de estancia sombreadas y reactiva la vida cotidiana de estudiantes y visitantes.',
          en: 'Illustrated elevation of the exposed-brick commercial pavilion framing shaded gathering areas and revitalizing daily student and visitor life.',
        },
        image: '/assets/uanl-cids/comercio.webp',
        imageAlt: {
          es: 'Ilustración arquitectónica en alzado del pabellón comercial de ladrillo con acceso sombreado y vegetación',
          en: 'Architectural elevation vignette of the brick commercial pavilion with shaded entrance and greenery',
        },
        stageFit: 'contain',
      },
    ],
  },
  {
    id: 'distrito-uni-juarez',
    title: 'DISTRITO UNI — JUÁREZ',
    location: 'Valle Condesa, Juárez, N.L.',
    year: 2024,
    areaSqm: '331+ ha',
    typologyKey: 'mixed',
    typology: {
      es: 'Urbanismo / Distrito Universitario',
      en: 'Urbanism / University District',
    },
    status: {
      es: '1er Lugar · Concurso Hábitat FARQ 2024',
      en: '1st Place · Hábitat FARQ 2024 Competition',
    },
    summary: {
      es: 'Proyecto ganador del 1er Lugar en el concurso Hábitat FARQ 2024. Plan maestro urbano en Valle Condesa que articula el Campus UANL Juárez con vivienda social, corredor comercial, ciclovías y transporte público digno bajo un enfoque de urbanismo por y para las personas.',
      en: '1st Place winner of the Hábitat FARQ 2024 competition. Urban master plan in Valle Condesa uniting UANL Campus Juárez with social housing, mixed-use commerce, protected bike lanes, and dignified public transit under a people-first urbanism framework.',
    },
    narrative: {
      es: 'Reconocido con el 1er Lugar en el concurso Hábitat FARQ 2024, DISTRITO UNI — JUÁREZ se emplaza en un polígono de más de 331 hectáreas en Valle Condesa, Juárez, Nuevo León —conectado por Av. Gran Parque, Av. Eloy Cavazos y la Carretera a San Mateo— para transformar un entorno periférico en una comunidad universitaria cohesionada, segura y caminable. El plan maestro integra el nuevo Campus UANL Juárez, vivienda unifamiliar y multifamiliar, comercio de proximidad, escuelas, canchas deportivas y paradas de transporte eficiente bajo los lineamientos de la Norma Estatal de Aceras (2019).',
      en: 'Awarded 1st Place in the Hábitat FARQ 2024 competition, DISTRITO UNI — JUÁREZ spans a 331+ hectare polygon in Valle Condesa, Juárez, Nuevo León—linked by Av. Gran Parque, Av. Eloy Cavazos, and Carretera a San Mateo—transforming a peripheral growth corridor into a cohesive, safe, and walkable university community. The master plan integrates the new UANL Campus Juárez, single- and multi-family social housing, neighborhood commerce, schools, sports courts, and efficient transit shelters aligned with Nuevo León’s 2019 State Sidewalk Standard.',
    },
    climateStrategy: {
      es: 'Energía solar en edificios públicos y escolares, fomento a edificaciones con criterios LEED, arborización con paleta vegetal nativa (álamo del río, anacahuita y ébano), economía circular y movilidad cero emisiones con autobuses eléctricos y ciclovías.',
      en: 'Solar generation on public and academic buildings, LEED-oriented green construction, native canopy planting (álamo del río, anacahuita, and ébano), circular recycling programs, and low-emission mobility via electric buses and protected bike lanes.',
    },
    materials: {
      es: 'Concreto aparente en volúmenes académicos y habitacionales, acero estructural negro en mobiliario y paradas, madera, piedra regional y vidrio templado en plantas bajas activas.',
      en: 'Board-formed exposed concrete across academic and housing blocks, blackened structural steel in transit shelters and street furniture, timber accents, regional stone, and active ground-floor glazing.',
    },
    structuralSystem: {
      es: 'Edificios universitarios elevados sobre columnas de concreto aparente que liberan plantas bajas permeables, complementados por bloques modulares de vivienda multifamiliar y cubiertas ligeras de acero para equipamiento urbano.',
      en: 'Elevated concrete-frame academic pavilions freeing permeable ground-level plazas, paired with modular mid-rise housing blocks and lightweight steel canopies for transit and urban amenities.',
    },
    image: '/assets/distrito-uni-juarez/campus_juarez_dia_final.webp',
    imageAlt: {
      es: 'Vista diurna del pabellón académico de concreto aparente en DISTRITO UNI — JUÁREZ con plaza exterior sombreada y usuarios',
      en: 'Daytime view of the exposed concrete academic pavilion in DISTRITO UNI — JUÁREZ with shaded outdoor plaza and visitors',
    },
    monograph: {
      subtitle: {
        es: 'Distrito Universitario y Desarrollo Urbano Integral · UANL Campus Juárez',
        en: 'University District & Comprehensive Urban Development · UANL Campus Juárez',
      },
      coordinates: 'Valle Condesa · Av. Gran Parque · Juárez, N.L.',
      concept: {
        tag: {
          es: 'Visión · Urbanismo para las Personas',
          en: 'Vision · People-First Urbanism',
        },
        headline: {
          es: 'Comunidad conectada, segura y caminable para todas las edades',
          en: 'A connected, safe, and walkable community for all ages',
        },
        description: {
          es: 'Distrito Uni busca consolidar una comunidad unida con sentido de pertenencia y armonía, ofreciendo no solo áreas conectadas entre sí, sino el equipamiento urbano y accesibilidad universal (Norma Estatal de Aceras 2019) para que desde un niño hasta un adulto mayor transiten con total calma y seguridad.',
          en: 'Distrito Uni fosters a cohesive community with a strong sense of belonging—combining interconnected districts with complete street infrastructure and universal accessibility (2019 State Sidewalk Standard) so everyone from children to older adults can move safely and calmly.',
        },
      },
      researchInsight: {
        tag: {
          es: 'Ejes Sustentables · Energía, Movilidad y LEED',
          en: 'Sustainability Pillars · Energy, Mobility & LEED',
        },
        headline: {
          es: 'Cuatro frentes de resiliencia urbana y ambiental',
          en: 'Four fronts of urban and environmental resilience',
        },
        description: {
          es: 'El diagnóstico territorial identificó baja cobertura de transporte público y dispersión periférica. Como respuesta, el plan articula paneles solares en equipamiento público, autobuses eléctricos con ciclovías segregadas, programas de reciclaje y economía circular, y edificaciones eficientes bajo certificaciones verdes tipo LEED.',
          en: 'Territorial diagnosis identified scarce transit coverage and peripheral sprawl. In response, the plan integrates solar energy on public buildings, electric buses with protected bike lanes, circular recycling systems, and resource-efficient LEED-oriented architecture.',
        },
      },
      programZones: [
        {
          code: '01',
          name: { es: 'UANL Campus Juárez', en: 'UANL Campus Juárez' },
          detail: {
            es: 'Pabellones académicos en concreto aparente sobre plantas bajas libres, plazas y canchas deportivas.',
            en: 'Exposed concrete academic pavilions on open pilotis, shaded plazas, and illuminated sports courts.',
          },
        },
        {
          code: '02',
          name: { es: 'Corredor Comercial', en: 'Commercial Corridor' },
          detail: {
            es: 'Edificios de usos mixtos, comercio de proximidad y cruces peatonales seguros con ciclovía.',
            en: 'Mixed-use hubs, neighborhood retail, and high-visibility pedestrian crossings with bike lanes.',
          },
        },
        {
          code: '03',
          name: { es: 'Vivienda Social', en: 'Social Housing' },
          detail: {
            es: 'Bloques habitacionales multifamiliares y unifamiliares integrados al transporte y áreas verdes.',
            en: 'Mid-rise multi-family and single-family housing directly linked to transit and green corridors.',
          },
        },
        {
          code: '04',
          name: { es: 'Movilidad y Equipamiento', en: 'Mobility & Amenities' },
          detail: {
            es: 'Paradas urbanas iluminadas, ciclovías continuas, escuelas básicas, centro deportivo y rotondas hito.',
            en: 'Lit transit shelters, continuous bikeways, primary/secondary schools, sports center, and landmark roundabouts.',
          },
        },
      ],
      siteMetrics: [
        {
          label: { es: 'Polígono de estudio', en: 'Study polygon' },
          value: '331+ ha',
          note: { es: 'Valle Condesa, Juárez, N.L.', en: 'Valle Condesa, Juárez, N.L.' },
        },
        {
          label: { es: 'Vialidades clave', en: 'Primary arterials' },
          value: '3 ejes',
          note: { es: 'Gran Parque · Eloy Cavazos · San Mateo', en: 'Gran Parque · Eloy Cavazos · San Mateo' },
        },
        {
          label: { es: 'Accesibilidad', en: 'Accessibility' },
          value: 'Norma 2019',
          note: { es: 'Norma Estatal de Aceras N.L.', en: 'N.L. State Sidewalk Standard' },
        },
        {
          label: { es: 'Ejes rectores', en: 'Core pillars' },
          value: '04',
          note: { es: 'Sustentabilidad · Infraestructura · Movilidad · Seguridad', en: 'Sustainability · Infrastructure · Mobility · Safety' },
        },
      ],
    },
    areas: [
      {
        id: 'juarez-campus-dia',
        title: {
          es: 'Pabellón Académico y Plaza Diurna',
          en: 'Academic Pavilion & Daytime Plaza',
        },
        category: {
          es: 'Portada y arquitectura universitaria',
          en: 'Cover & campus architecture',
        },
        description: {
          es: 'Edificio académico de concreto aparente elevado sobre columnas que genera una planta baja abierta y accesible, acompañada de terrazas sombreadas, áreas de convivencia al aire libre y arborización nativa.',
          en: 'Board-formed concrete academic pavilion lifted on pilotis to create an open, universally accessible ground plaza with shaded outdoor seating and native canopy trees.',
        },
        image: '/assets/distrito-uni-juarez/campus_juarez_dia_final.webp',
        imageAlt: {
          es: 'Vista diurna del pabellón académico de concreto aparente en Campus Juárez con plaza exterior sombreada y usuarios',
          en: 'Daytime view of the exposed concrete academic pavilion at Campus Juárez with shaded outdoor plaza and visitors',
        },
      },
      {
        id: 'juarez-plan-urbano',
        title: {
          es: 'Plan Maestro y Zonificación Urbana',
          en: 'Urban Master Plan & Zoning',
        },
        category: {
          es: 'Ordenamiento territorial',
          en: 'Territorial master plan',
        },
        description: {
          es: 'Planta de conjunto sobre el polígono de Valle Condesa que articula UANL Campus Juárez, centro deportivo, kínder, primaria, secundaria, zonas unifamiliares y multifamiliares, comercio de proximidad y tres rotondas hito.',
          en: 'Site-wide master plan over Valle Condesa organizing UANL Campus Juárez, sports complex, kindergarten, primary and secondary schools, single- and multi-family housing, retail, and three landmark roundabouts.',
        },
        image: '/assets/distrito-uni-juarez/plan_urbano.webp',
        imageAlt: {
          es: 'Plan maestro urbano aéreo de Distrito Uni Juárez señalando UANL Campus Juárez, zonas habitacionales, escuelas, comercio y centro deportivo',
          en: 'Aerial urban master plan of Distrito Uni Juárez labeling UANL Campus Juárez, residential zones, schools, retail, and sports center',
        },
      },
      {
        id: 'juarez-campus-nocturno',
        title: {
          es: 'Vista Aérea Nocturna — Campus UANL Juárez',
          en: 'Aerial Night View — UANL Campus Juárez',
        },
        category: {
          es: 'Conjunto universitario',
          en: 'University campus ensemble',
        },
        description: {
          es: 'Perspectiva nocturna del Campus UANL Juárez que articula los edificios académicos en concreto aparente, canchas deportivas iluminadas, estacionamiento arbolado y bahía de transporte público sobre la avenida principal.',
          en: 'Aerial night perspective of UANL Campus Juárez uniting exposed concrete academic buildings, illuminated multi-sport courts, tree-shaded parking, and the main avenue public transit bay.',
        },
        image: '/assets/distrito-uni-juarez/campus_juarez_nocturno_final.webp',
        imageAlt: {
          es: 'Vista aérea nocturna del Campus UANL Juárez con canchas deportivas iluminadas, pabellones de concreto y parada de autobús',
          en: 'Aerial night view of UANL Campus Juárez with lit sports courts, concrete pavilions, and bus shelter',
        },
      },
      {
        id: 'juarez-cruce-peatonal',
        title: {
          es: 'Corredor Comercial y Cruce Peatonal Seguro',
          en: 'Commercial Hub & Safe Pedestrian Crossing',
        },
        category: {
          es: 'Norma Estatal de Aceras',
          en: 'Complete street & walkability',
        },
        description: {
          es: 'Intersección de usos mixtos con banquetas amplias arboladas, bolardos luminosos, ciclovía segregada y paso peatonal de alta visibilidad que prioriza la seguridad y reactiva la planta baja comercial.',
          en: 'Mixed-use corner featuring wide tree-lined sidewalks, illuminated bollards, a segregated bike lane, and high-visibility crosswalks prioritizing pedestrian safety and active retail frontages.',
        },
        image: '/assets/distrito-uni-juarez/cruce_peatonal_final.webp',
        imageAlt: {
          es: 'Cruce peatonal urbano con bolardos iluminados, ciclovía roja, palmas y edificio de usos mixtos en Distrito Uni Juárez',
          en: 'Urban pedestrian crossing with lit bollards, red bike lane, palms, and mixed-use commercial building in Distrito Uni Juárez',
        },
      },
      {
        id: 'juarez-parada-urbana',
        title: {
          es: 'Parada de Transporte Público y Ciclovía',
          en: 'Public Transit Shelter & Bikeway',
        },
        category: {
          es: 'Movilidad sustentable',
          en: 'Sustainable mobility',
        },
        description: {
          es: 'Estación de transporte público con cubierta ligera de acero iluminada, bancas de madera, ciclopuertos integrados y ciclovía continua para garantizar traslados dignos y seguros al anochecer.',
          en: 'Illuminated steel-and-timber transit shelter equipped with integrated bike racks, glowing pedestrian bollards, and a continuous red bikeway ensuring safe, dignified evening commutes.',
        },
        image: '/assets/distrito-uni-juarez/parada_urbana_final.webp',
        imageAlt: {
          es: 'Parada urbana nocturna iluminada con estructura metálica negra, bancas de madera, ciclovía y autobús público',
          en: 'Illuminated night transit stop with blackened steel canopy, timber benches, bike lane, and public bus',
        },
      },
      {
        id: 'juarez-vivienda-social',
        title: {
          es: 'Vivienda Social y Corredor Multifamiliar',
          en: 'Social Housing & Multi-Family Corridor',
        },
        category: {
          es: 'Comunidad y hábitat',
          en: 'Community & housing',
        },
        description: {
          es: 'Conjunto habitacional multifamiliar de media densidad en concreto texturizado con balcones y frentes activos hacia el corredor arbolado de transporte y ciclovía, integrando vivienda digna al distrito universitario.',
          en: 'Mid-rise multi-family social housing in textured concrete with balconies fronting the palm-lined transit and cycling corridor, anchoring accessible living within the university district.',
        },
        image: '/assets/distrito-uni-juarez/vivienda_social_final.webp',
        imageAlt: {
          es: 'Edificios de vivienda social multifamiliar en concreto aparente frente a avenida arbolada con ciclovía en Distrito Uni Juárez',
          en: 'Multi-family social housing blocks in textured concrete fronting a palm-lined avenue and bike lane in Distrito Uni Juárez',
        },
      },
      {
        id: 'juarez-maqueta-premio',
        title: {
          es: '1er Lugar Hábitat FARQ UANL 2024 — Maqueta',
          en: '1st Place Hábitat FARQ UANL 2024 — Scale Model',
        },
        category: {
          es: 'Reconocimiento y maqueta física',
          en: 'Award & physical scale model',
        },
        description: {
          es: 'Maqueta arquitectónica y urbana en madera cortada con láser del Campus Juárez y su entorno, exhibida junto a los trofeos de 1er Lugar en Hábitat FARQ UANL 2024 y las láminas de análisis.',
          en: 'Laser-cut wooden architectural and urban scale model of Campus Juárez and its master plan, displayed alongside the 1st Place Hábitat FARQ UANL 2024 awards and analysis boards.',
        },
        image: '/assets/distrito-uni-juarez/whatsapp_image_2026-12-20_at_12.47.44_am.webp',
        imageAlt: {
          es: 'Maqueta física en madera de Distrito Uni Juárez junto a los trofeos de 1er Lugar Hábitat FARQ UANL 2024 y láminas del plan maestro',
          en: 'Physical wooden scale model of Distrito Uni Juárez with 1st Place Hábitat FARQ UANL 2024 trophies and master plan boards',
        },
        stageFit: 'contain',
      },
      {
        id: 'juarez-exposicion-presentacion',
        title: {
          es: 'Presentación en Exposición Hábitat FARQ',
          en: 'Hábitat FARQ Exhibition Presentation',
        },
        category: {
          es: 'Divulgación académica',
          en: 'Academic exhibition',
        },
        description: {
          es: 'Presentación oficial del Plan Maestro de Distrito Universitario Juárez en la Facultad de Arquitectura UANL, integrando maqueta física, láminas de diagnóstico y folleto editorial.',
          en: 'Official presentation of the Juárez University District Master Plan at the UANL School of Architecture, bringing together the physical scale model, diagnostic boards, and editorial brochure.',
        },
        image: '/assets/distrito-uni-juarez/whatsapp_image_2026-12-20_at_12.47.45_am.webp',
        imageAlt: {
          es: 'Presentación de Distrito Uni Juárez en la exposición Hábitat FARQ UANL junto a la maqueta y láminas del plan maestro',
          en: 'Presentation of Distrito Uni Juárez at the Hábitat FARQ UANL exhibition beside the scale model and master plan boards',
        },
        stageFit: 'contain',
      },
      {
        id: 'juarez-exposicion-movilidad',
        title: {
          es: 'Revisión de Movilidad y Plano Manzanero',
          en: 'Mobility & Block Layout Review',
        },
        category: {
          es: 'Exposición y recorrido 3D',
          en: 'Exhibition & 3D walkthrough',
        },
        description: {
          es: 'Vista del módulo de exposición detallando las secciones viales, rutas de transporte, plano manzanero, recorrido digital interactivo y la maqueta general del campus.',
          en: 'View of the exhibition booth detailing street cross-sections, transit routes, block layout plans, interactive 3D walkthrough, and the campus scale model.',
        },
        image: '/assets/distrito-uni-juarez/whatsapp_image_2026-12-20_at_12.47.45_a.webp',
        imageAlt: {
          es: 'Revisión de láminas de movilidad y plano manzanero junto a la maqueta física y modelo 3D de Distrito Uni Juárez',
          en: 'Review of mobility and block layout boards alongside the physical scale model and 3D model of Distrito Uni Juárez',
        },
        stageFit: 'contain',
      },
    ],
  },
  {
    id: 'gala-pristina',
    title: 'GALA PRISTINA',
    location: 'San Juan de Dios, Guadalajara, Jal.',
    year: 2026,
    areaSqm: '370 m²',
    typologyKey: 'commercial',
    typology: {
      es: 'Cultural / Galería de Arte y Estudio',
      en: 'Cultural / Art Gallery & Studio',
    },
    status: {
      es: 'Proyecto arquitectónico · Repentina',
      en: 'Architectural project · Charette',
    },
    summary: {
      es: 'Galería de arte y estudio en San Juan de Dios, Guadalajara, que integra producción artística y exhibición en un mismo recinto tras una fachada patrimonial, articulado por seis cubos verdes de luz natural y un jardín de contemplación.',
      en: 'Art gallery and studio in San Juan de Dios, Guadalajara, uniting artistic production and exhibition behind a heritage street facade, articulated by six daylit frosted-glass green courtyards and a contemplation garden.',
    },
    narrative: {
      es: 'Ubicado en Jarauta 291, en el corazón de San Juan de Dios, Guadalajara, GALA PRISTINA nace de la búsqueda cultural entre la apreciación del arte y la creatividad comunitaria. En un predio urbano profundo de 39.61 × 9.70 m, el proyecto conserva la expresión barrial de la fachada para revelar en su interior una secuencia museográfica serena que vincula galería y taller: mostrando tanto el proceso creativo como la obra terminada para fortalecer la identidad cultural y la economía local de artistas emergentes.',
      en: 'Located at Jarauta 291 in the heart of San Juan de Dios, Guadalajara, GALA PRISTINA bridges art appreciation and community creativity. Set within a deep 39.61 × 9.70 m urban lot, the project preserves the vernacular street facade while revealing a serene museum sequence inside that connects gallery and workshops—inviting visitors to experience both the creative process and finished works while supporting emerging local artists.',
    },
    climateStrategy: {
      es: 'Calibrado al clima templado de Guadalajara (media < 18 °C, precipitación < 800 mm), seis Cubos Verdes (C.V.) en vidrio esmerilado con tragaluces cenitales y un Jardín de Contemplación inyectan luz natural difusa y ventilación cruzada pasiva a toda la nave.',
      en: 'Tuned to Guadalajara’s temperate climate (mean < 18 °C, rainfall < 800 mm), six frosted-glass Green Cubes (C.V.) topped by skylights and a rear Contemplation Garden bring diffused daylight and passive cross-ventilation along the deep footprint.',
    },
    materials: {
      es: 'Ladrillo aparente y aplanado tradicional en fachada, concreto pulido en pisos de galería, vidrio esmerilado translúcido en cubos verdes, lambrín de madera de encino en talleres y herrería negra.',
      en: 'Traditional brick and lime plaster street facade, honed concrete gallery floors, translucent frosted glass enclosing the green courtyards, warm oak wall cladding in the studios, and blackened steel frames.',
    },
    structuralSystem: {
      es: 'Muros perimetrales de carga con losas aligeradas y tres lucernarios metálicos rítmicos sobre los cubos verdes que estructuran la secuencia longitudinal libre de columnas.',
      en: 'Load-bearing perimeter walls supporting lightened roof slabs punctuated by three rhythmic steel-framed skylights over the green courtyards, creating a column-free longitudinal gallery.',
    },
    image: '/assets/gala-pristina/fachada_final.webp',
    imageAlt: {
      es: 'Fachada patrimonial de GALA PRISTINA en San Juan de Dios, Guadalajara, con friso de ladrillo rojo, rejas de herrería y acceso con celosía',
      en: 'Heritage street facade of GALA PRISTINA in San Juan de Dios, Guadalajara, with red brick frieze, wrought-iron grilles, and filigree entrance',
    },
    monograph: {
      subtitle: {
        es: 'Galería de Arte y Estudio · Jarauta 291, San Juan de Dios',
        en: 'Art Gallery & Studio · Jarauta 291, San Juan de Dios',
      },
      coordinates: 'Jarauta 291 · San Juan de Dios, Guadalajara, Jalisco',
      concept: {
        tag: {
          es: 'Concepto · Arte como Núcleo Social',
          en: 'Concept · Art as a Social Core',
        },
        headline: {
          es: 'Unir el proceso creativo y la exhibición en un mismo recinto',
          en: 'Uniting creative production and exhibition in a single sanctuary',
        },
        description: {
          es: 'GALA PRISTINA concibe el arte no como una admiración efímera, sino como un motor vivo de reactivación cultural en San Juan de Dios. Al conectar directamente la sala principal y escultórica con los talleres colaborativo y personal, el visitante recorre el ciclo completo de la obra.',
          en: 'GALA PRISTINA treats art not as fleeting admiration, but as a living catalyst for cultural revitalization in San Juan de Dios. By linking the painting and sculpture halls directly to collaborative and private studios, visitors witness the full creative cycle.',
        },
      },
      researchInsight: {
        tag: {
          es: 'Estrategia Espacial · Cubos Verdes (C.V.)',
          en: 'Spatial Strategy · Green Cubes (C.V.)',
        },
        headline: {
          es: 'Seis patios de luz difusa a lo largo de una nave profunda',
          en: 'Six diffused daylight courts along a deep urban lot',
        },
        description: {
          es: 'Para resolver la profundidad de 39.61 m del lote entre medianeras, el proyecto inserta tres pares de Cubos Verdes (C.V.) acristalados en vidrio esmerilado que funcionan como linternas vegetales: filtran la radiación directa, ventilan de forma pasiva y enmarcan pausas contemplativas.',
          en: 'To resolve the 39.61 m depth of the party-wall lot, three pairs of frosted-glass Green Cubes (C.V.) act as botanical lanterns—diffusing harsh daylight for artwork conservation, driving passive ventilation, and framing contemplative pauses.',
        },
      },
      programZones: [
        {
          code: '01',
          name: { es: 'Vestíbulo y Sala Principal', en: 'Foyer & Main Gallery' },
          detail: {
            es: 'Recibidor, oficina, servicios y sala pictórica principal bañada por luz indirecta.',
            en: 'Arrival foyer, office, restrooms, and primary painting hall washed in indirect light.',
          },
        },
        {
          code: '02',
          name: { es: 'Exposición Escultórica', en: 'Sculpture Court' },
          detail: {
            es: 'Sala secundaria enmarcada por cubos verdes translúcidos con vitrinas museográficas.',
            en: 'Secondary hall framed symmetrically by translucent green courtyards and glass vitrines.',
          },
        },
        {
          code: '03',
          name: { es: 'Talleres de Producción', en: 'Art Studios' },
          detail: {
            es: 'Taller colaborativo con tragaluz lineal y taller personal revestidos en madera cálida.',
            en: 'Skylit collaborative workshop and private artist studio clad in warm timber.',
          },
        },
        {
          code: '04',
          name: { es: 'Jardín de Contemplación', en: 'Contemplation Garden' },
          detail: {
            es: 'Remate vegetal al fondo del predio que conecta visual y climáticamente con los talleres.',
            en: 'Botanical courtyard anchoring the rear of the lot, visually and climatically linked to the studios.',
          },
        },
      ],
      siteMetrics: [
        {
          label: { es: 'Dimensiones del lote', en: 'Lot dimensions' },
          value: '39.6 × 9.7 m',
          note: { es: 'Predio urbano entre medianeras', en: 'Deep urban party-wall lot' },
        },
        {
          label: { es: 'Cubos Verdes (C.V.)', en: 'Green Cubes (C.V.)' },
          value: '06 patios',
          note: { es: 'Luz difusa y ventilación cruzada', en: 'Diffused daylight & ventilation' },
        },
        {
          label: { es: 'Clima del sitio', en: 'Site climate' },
          value: '10–25 °C',
          note: { es: 'Media < 18 °C · Guadalajara', en: 'Mean < 18 °C · Guadalajara' },
        },
        {
          label: { es: 'Usuarios clave', en: 'Core users' },
          value: '04 perfiles',
          note: { es: 'Artistas · Compradores · Equipo · Público', en: 'Artists · Collectors · Staff · Public' },
        },
      ],
    },
    areas: [
      {
        id: 'gala-fachada',
        title: {
          es: 'Fachada Patrimonial — Jarauta 291',
          en: 'Heritage Street Facade — Jarauta 291',
        },
        category: {
          es: 'Portada e integración barrial',
          en: 'Cover & neighborhood integration',
        },
        description: {
          es: 'Frente urbano en San Juan de Dios que respeta la escala y materialidad histórica del barrio —aplanado blanco, friso de ladrillo rojo, herrerías tradicionales y puerta con celosía— como umbral silencioso hacia la galería.',
          en: 'Street elevation in San Juan de Dios honoring historic neighborhood scale and materiality—white plaster, red brick frieze, wrought-iron grilles, and filigree doorway—as a quiet threshold to the gallery.',
        },
        image: '/assets/gala-pristina/fachada_final.webp',
        imageAlt: {
          es: 'Fachada exterior de GALA PRISTINA en Jarauta 291, Guadalajara, con ladrillo rojo y muro blanco',
          en: 'Exterior street facade of GALA PRISTINA at Jarauta 291, Guadalajara, in red brick and white plaster',
        },
      },
      {
        id: 'gala-sala-ppal-1',
        title: {
          es: 'Sala Principal — Galería Pictórica',
          en: 'Main Hall — Painting Gallery',
        },
        category: {
          es: 'Exhibición principal',
          en: 'Primary exhibition',
        },
        description: {
          es: 'Recinto museográfico de piso de concreto pulido, iluminación perimetral indirecta, rieles de acento negro mate y bancas minimalistas junto a los cubos verdes en vidrio esmerilado.',
          en: 'Museum hall featuring honed concrete floors, perimeter cove wash, matte-black track spotlights, minimalist benches, and glowing frosted-glass green courtyards.',
        },
        image: '/assets/gala-pristina/sala_ppal_1.webp',
        imageAlt: {
          es: 'Sala principal de exposición de GALA PRISTINA con visitantes, bancas minimalistas y cubos verdes de vidrio esmerilado',
          en: 'Main exhibition hall of GALA PRISTINA with visitors, minimalist benches, and frosted-glass green cubes',
        },
      },
      {
        id: 'gala-sala-ppal-2',
        title: {
          es: 'Sala Principal y Cubos Verdes',
          en: 'Main Hall & Frosted Green Cubes',
        },
        category: {
          es: 'Luz difusa y recorrido',
          en: 'Diffused daylight & circulation',
        },
        description: {
          es: 'Perspectiva hacia el segundo tramo de la galería donde las obras dialogan con la silueta difusa de la vegetación interior, filtrando la luz natural sin dañar las piezas expuestas.',
          en: 'Perspective toward the second bay of the gallery where suspended paintings dialogue with soft silhouettes of interior foliage, filtering daylight safely for conservation.',
        },
        image: '/assets/gala-pristina/sala_ppal_2.webp',
        imageAlt: {
          es: 'Segunda vista de la sala principal de GALA PRISTINA destacando los cubos verdes iluminados con luz natural',
          en: 'Second view of GALA PRISTINA main gallery highlighting daylit frosted-glass green cubes',
        },
      },
      {
        id: 'gala-exposicion-escultorica',
        title: {
          es: 'Exposición Escultórica (Sala Secundaria)',
          en: 'Sculpture Exhibition (Secondary Hall)',
        },
        category: {
          es: 'Galería de escultura',
          en: 'Sculpture gallery',
        },
        description: {
          es: 'Sala íntima flanqueada simétricamente por dos cubos verdes translúcidos, diseñada con vitrinas de vidrio sobre pedestales blancos para la contemplación de escultura contemporánea.',
          en: 'Intimate exhibition room flanked symmetrically by twin translucent green cubes, furnished with glass display vitrines on white plinths for contemporary sculpture.',
        },
        image: '/assets/gala-pristina/exposicion_escultorica.webp',
        imageAlt: {
          es: 'Sala de exposición escultórica de GALA PRISTINA con vitrinas de vidrio entre dos patios vegetales esmerilados',
          en: 'Sculpture exhibition hall at GALA PRISTINA with glass vitrines framed by frosted botanical courts',
        },
      },
      {
        id: 'gala-taller-colaborativo',
        title: {
          es: 'Taller Colaborativo',
          en: 'Collaborative Art Workshop',
        },
        category: {
          es: 'Producción comunitaria',
          en: 'Community production',
        },
        description: {
          es: 'Espacio de trabajo colectivo revestido en madera de encino, iluminado por un tragaluz lineal cenital y abierto mediante canceles corredizos hacia el jardín de contemplación posterior.',
          en: 'Oak-clad collective workshop illuminated by a continuous linear skylight and opening through full-height sliding glass directly onto the rear contemplation garden.',
        },
        image: '/assets/gala-pristina/taller_colaborativo.webp',
        imageAlt: {
          es: 'Taller colaborativo de GALA PRISTINA con mesa de madera, tragaluz lineal y vista al jardín posterior',
          en: 'Collaborative workshop at GALA PRISTINA with oak worktable, linear skylight, and rear garden view',
        },
      },
      {
        id: 'gala-taller-personal',
        title: {
          es: 'Taller Personal del Artista',
          en: 'Private Artist Studio',
        },
        category: {
          es: 'Estudio de creación',
          en: 'Creation studio',
        },
        description: {
          es: 'Estudio privado de pintura y dibujo en lambrín vertical de madera y concreto pulido, con cortinaje blanco traslúcido y contacto directo con el jardín contemplativo.',
          en: 'Private painting and drawing studio in vertical timber slats and polished concrete, softened by sheer white drapery and direct views into the contemplation garden.',
        },
        image: '/assets/gala-pristina/taller_personal.webp',
        imageAlt: {
          es: 'Taller personal de GALA PRISTINA con caballete de pintura, mesa de dibujo en madera y ventanal al jardín',
          en: 'Private studio at GALA PRISTINA with painting easel, timber drafting table, and garden glazing',
        },
      },
      {
        id: 'gala-planta-arquitectonica',
        title: {
          es: 'Planta Arquitectónica',
          en: 'Architectural Floor Plan',
        },
        category: {
          es: 'Planimetría · Distribución',
          en: 'Drawings · Floor plan',
        },
        description: {
          es: 'Planta acotada del lote de 39.61 × 9.70 m que muestra la secuencia axial desde el recibidor y vestíbulo hasta las salas de exhibición, los seis cubos verdes (C.V.), talleres y jardín de contemplación.',
          en: 'Dimensioned floor plan of the 39.61 × 9.70 m lot illustrating the axial progression from foyer through main and secondary galleries, six Green Cubes (C.V.), studios, and contemplation garden.',
        },
        image: '/assets/gala-pristina/plano_arquitectonico.webp',
        imageAlt: {
          es: 'Planta arquitectónica acotada de GALA PRISTINA mostrando salas, cubos verdes, talleres y jardín de contemplación',
          en: 'Dimensioned architectural floor plan of GALA PRISTINA showing galleries, green cubes, studios, and garden',
        },
        stageFit: 'contain',
      },
      {
        id: 'gala-seccion',
        title: {
          es: 'Corte Longitudinal',
          en: 'Longitudinal Section',
        },
        category: {
          es: 'Planimetría · Espacialidad',
          en: 'Drawings · Section',
        },
        description: {
          es: 'Sección longitudinal que revela la jerarquía de alturas, los tres lucernarios piramidales sobre los cubos verdes (C.V.), el tránsito entre galería y talleres y el remate en el jardín posterior.',
          en: 'Longitudinal section revealing ceiling heights, the three pitched skylights crowning the Green Cubes (C.V.), the transition from exhibition halls to studios, and the rear garden.',
        },
        image: '/assets/gala-pristina/seccion.webp',
        imageAlt: {
          es: 'Corte longitudinal arquitectónico de GALA PRISTINA mostrando vestíbulo, cubos verdes con tragaluces, salas, talleres y jardín',
          en: 'Longitudinal architectural section of GALA PRISTINA showing foyer, skylit green cubes, galleries, studios, and garden',
        },
        stageFit: 'contain',
      },
    ],
  },
];

export const WORKS_PROJECTS: FeaturedProject[] = [
  {
    id: 'sile',
    title: 'SILÉ',
    location: 'San Pedro Garza García, N.L.',
    year: 2026,
    areaSqm: 'Remodelación integral',
    typologyKey: 'residential',
    typology: {
      es: 'Interiorismo / Remodelación Residencial',
      en: 'Interior Design / Residential Remodel',
    },
    status: {
      es: 'By-Matia · Colaboración',
      en: 'By-Matia · Collaboration',
    },
    summary: {
      es: 'Remodelación interior integral para una residencia en San Pedro Garza García, desarrollada por By-Matia con participación como colaborador en diseño de interiores, modelado y desarrollo de planos ejecutivos de carpintería y acabados.',
      en: 'Comprehensive interior remodeling for a private residence in San Pedro Garza García, developed by By-Matia with collaboration on interior design, visualization, and executive millwork and finishes drawings.',
    },
    narrative: {
      es: 'SILÉ reinterpreta las áreas sociales y privadas de una residencia en San Pedro Garza García a través de una paleta material cálida, atemporal y táctil. Desarrollado de la mano de By-Matia, el proyecto articula recibidor a doble altura, sala principal con bar integrado, comedor con buffetera en mármol negro, cocina integral con isla escultórica de travertino, desayunador enmarcado por retícula de herrería y espejos, así como terrazas frontal y trasera vinculadas con el exterior. Toda la documentación constructiva fue unificada en un juego completo de Planos Ejecutivos.',
      en: 'SILÉ reimagines the social and private spaces of a San Pedro Garza García residence through a warm, timeless, and tactile material palette. Developed alongside By-Matia, the intervention brings together a double-height foyer, main living room with integrated bar, dining room with a veined black marble buffet niche, bespoke oak kitchen with a curved travertine island, mirror-framed breakfast nook, and front and rear lounges connected to the outdoors. Full construction documentation is unified in an Executive Drawings package.',
    },
    climateStrategy: {
      es: 'Iluminación arquitectónica por capas (luz indirecta en cajillos, acentos puntuales y colgantes cálidos), cortinajes traslúcidos que tamizan el asoleamiento y continuidad espacial hacia las terrazas cubiertas.',
      en: 'Layered architectural lighting (recessed coves, accent spots, and warm pendants), sheer drapery softening daylight, and seamless indoor-outdoor continuity toward shaded terraces.',
    },
    materials: {
      es: 'Carpintería a medida en nogal y encino claro, isla en travertino curvo, mármol veteado blanco y negro, muros en estuco mineral texturizado, plafones con inserto de ratán tejido, vidrio acanalado y pisos pétreos oscuros.',
      en: 'Bespoke walnut and light oak millwork, curved travertine island, veined black and white marbles, textured mineral plaster walls, woven rattan ceiling inlays, fluted glass, and dark stone flooring.',
    },
    structuralSystem: {
      es: 'Intervención interior integral sobre estructura residencial existente, resolviendo carpinterías fijas a medida, herrerías finas, plafones acústicos y coordinación ejecutiva de instalaciones e iluminación.',
      en: 'Comprehensive interior build-out within an existing residential structure, resolving custom fixed millwork, slender blackened steel frames, wood-and-rattan soffits, and coordinated lighting/MEP execution.',
    },
    image: '/assets/sile/sala_final.webp',
    imageAlt: {
      es: 'Sala principal de SILÉ en San Pedro Garza García con plafón de ratán, bar de nogal iluminado, mesas de mármol y muro texturizado',
      en: 'Main living room of SILÉ in San Pedro Garza García with woven rattan ceiling inlay, backlit walnut bar, marble coffee tables, and textured plaster walls',
    },
    executivePlans: {
      label: {
        es: 'Planos ejecutivos',
        en: 'Executive drawings',
      },
      url: '/assets/sile/Planos_Ejecutivos_SILE.pdf',
      note: {
        es: '23 láminas · PDF',
        en: '23 sheets · PDF',
      },
    },
    monograph: {
      subtitle: {
        es: 'Remodelación Residencial e Interiorismo · By-Matia (Colaboración)',
        en: 'Residential Remodel & Interior Design · By-Matia (Collaboration)',
      },
      coordinates: 'San Pedro Garza García, N.L. · Proyecto Ejecutivo & Interiorismo',
      concept: {
        tag: {
          es: 'Autoría y Colaboración · By-Matia',
          en: 'Authorship & Collaboration · By-Matia',
        },
        headline: {
          es: 'Calidez mineral, carpintería a medida y serenidad doméstica',
          en: 'Mineral warmth, bespoke millwork, and domestic serenity',
        },
        description: {
          es: 'Concebido por By-Matia con colaboración directa en desarrollo de interiores, visualización arquitectónica y planos ejecutivos, SILÉ equilibra el contraste entre maderas nobles, mármoles veteados y texturas tejidas para lograr una atmósfera contemporánea y serena.',
          en: 'Conceived by By-Matia with direct collaboration across interior development, architectural visualization, and executive documentation, SILÉ balances fine woods, veined marbles, and woven textures for a calm contemporary atmosphere.',
        },
      },
      researchInsight: {
        tag: {
          es: 'Documentación · Planos Ejecutivos Unificados',
          en: 'Documentation · Unified Executive Drawings',
        },
        headline: {
          es: 'Detalle constructivo listo para obra en 23 láminas',
          en: 'Construction-ready detailing across 23 executive sheets',
        },
        description: {
          es: 'Los paquetes ejecutivos de Recibidor, Cocina, Desayunador, Terrazas y Baño se unificaron en un solo documento PDF consultable en una pestaña aparte, manteniendo la página principal ligera y enfocada en la experiencia espacial.',
          en: 'The executive sets for Foyer, Kitchen, Breakfast Nook, Terraces, and Bathroom are consolidated into a single PDF document accessible in a separate tab, keeping the main portfolio uncluttered and focused on spatial experience.',
        },
      },
      programZones: [
        {
          code: '01',
          name: { es: 'Sala y Comedor', en: 'Living & Dining' },
          detail: {
            es: 'Bar de nogal retroiluminado, plafones de ratán y buffetera en mármol negro veteado.',
            en: 'Backlit walnut bar, rattan ceiling inlays, and veined black marble buffet niche.',
          },
        },
        {
          code: '02',
          name: { es: 'Cocina Integral', en: 'Bespoke Kitchen' },
          detail: {
            es: 'Isla curva de travertino, carpintería de encino claro y cielo envigado de madera.',
            en: 'Curved travertine island, light oak millwork, and ribbed timber beam ceiling.',
          },
        },
        {
          code: '03',
          name: { es: 'Desayunador y Recibidor', en: 'Breakfast Nook & Foyer' },
          detail: {
            es: 'Retícula de herrería con espejos, plafón circular iluminado y acceso a doble altura.',
            en: 'Blackened steel and mirror grid, cove-lit circular ceiling, and double-height entry.',
          },
        },
        {
          code: '04',
          name: { es: 'Terrazas', en: 'Terraces' },
          detail: {
            es: 'Estancias frontal y trasera con mobiliario de madera, lino y zoclos pétreos.',
            en: 'Front and rear outdoor lounges with timber seating, linen daybeds, and stone plinths.',
          },
        },
      ],
    },
    areas: [
      {
        id: 'sile-sala',
        title: {
          es: 'Sala Principal y Bar Integrado',
          en: 'Main Living Room & Integrated Bar',
        },
        category: {
          es: 'Portada y área social',
          en: 'Cover & main living',
        },
        description: {
          es: 'Estancia principal con muros en estuco mineral, plafón con inserto de ratán tejido, mueble bar de nogal retroiluminado, mesas de centro pétreas y cancel corredizo de vidrio acanalado.',
          en: 'Primary living room featuring mineral plaster walls, woven rattan ceiling inlay, backlit walnut bar cabinetry, organic marble coffee tables, and fluted glass sliding doors.',
        },
        image: '/assets/sile/sala_final.webp',
        imageAlt: {
          es: 'Sala principal de SILÉ con mueble bar de nogal iluminado, plafón de ratán y mobiliario contemporáneo',
          en: 'SILÉ main living room with backlit walnut bar, woven rattan ceiling, and contemporary seating',
        },
      },
      {
        id: 'sile-buffetera',
        title: {
          es: 'Comedor y Buffetera en Mármol Negro',
          en: 'Dining Room & Black Marble Buffet',
        },
        category: {
          es: 'Carpintería y piedra natural',
          en: 'Millwork & natural stone',
        },
        description: {
          es: 'Comedor en madera de nogal bajo dos luminarias cónicas negro mate, respaldado por lambrines de piso a techo que enmarcan un nicho de mármol negro veteado y repisas metálicas.',
          en: 'Walnut dining table beneath twin matte-black drum pendants, backed by full-height walnut paneling framing a dramatic black-and-white veined marble buffet niche.',
        },
        image: '/assets/sile/buffetera.webp',
        imageAlt: {
          es: 'Comedor y buffetera de SILÉ en nogal y mármol negro veteado con lámparas colgantes negras',
          en: 'SILÉ dining room and walnut buffet with veined black marble niche and matte black pendant lamps',
        },
      },
      {
        id: 'sile-cocina-2',
        title: {
          es: 'Cocina Integral e Isla en Travertino',
          en: 'Bespoke Kitchen & Travertine Island',
        },
        category: {
          es: 'Corazón doméstico',
          en: 'Culinary heart',
        },
        description: {
          es: 'Cocina en encino claro bajo cielo envigado de madera, protagonizada por una isla monolítica curva de travertino, salpicadero de mármol veteado y cinco colgantes de vidrio.',
          en: 'Light oak kitchen beneath a ribbed wood beam ceiling, anchored by a curved monolithic travertine island, veined marble backsplash, and five glass pendant lights.',
        },
        image: '/assets/sile/cocina_2_final.webp',
        imageAlt: {
          es: 'Cocina integral de SILÉ con isla curva de travertino, cielo envigado de madera y cubierta de mármol',
          en: 'SILÉ custom kitchen with curved travertine island, timber beam ceiling, and veined marble backsplash',
        },
      },
      {
        id: 'sile-cocina-1',
        title: {
          es: 'Detalle de Isla y Carpintería de Cocina',
          en: 'Island Detail & Kitchen Millwork',
        },
        category: {
          es: 'Detalle ejecutivo',
          en: 'Executive millwork detail',
        },
        description: {
          es: 'Alzado interior de la cocina que resalta el encuentro curvo de la piedra travertino con la carpintería de encino claro, nichos abiertos, puertas ocultas y persiana romana de lino.',
          en: 'Interior elevation highlighting the curved travertine island wrap, flush light oak cabinetry, open shelving niches, integrated door, and woven linen Roman shade.',
        },
        image: '/assets/sile/cocina_1.webp',
        imageAlt: {
          es: 'Vista frontal de la isla curva de travertino y carpintería de encino claro en la cocina de SILÉ',
          en: 'Front view of the curved travertine island and light oak millwork in the SILÉ kitchen',
        },
      },
      {
        id: 'sile-cocina-3',
        title: {
          es: 'Perspectiva de Cocina y Jardín Exterior',
          en: 'Kitchen Perspective & Garden View',
        },
        category: {
          es: 'Luz natural y paisaje',
          en: 'Daylight & garden view',
        },
        description: {
          es: 'Eje visual a lo largo de la isla de travertino rematado por un gran ventanal en herrería negra hacia el jardín exterior y el perfil urbano de Monterrey, sobre piso pétreo oscuro.',
          en: 'Axial perspective along the travertine island culminating in a black-framed garden window overlooking greenery and Monterrey’s skyline atop dark stone flooring.',
        },
        image: '/assets/sile/cocina_imagen_3_final.webp',
        imageAlt: {
          es: 'Perspectiva longitudinal de la cocina SILÉ con isla de travertino y ventanal hacia el jardín',
          en: 'Axial view of the SILÉ kitchen with travertine island and garden window',
        },
      },
      {
        id: 'sile-desayunador',
        title: {
          es: 'Desayunador y Espejos Reticulados',
          en: 'Breakfast Nook & Mirror Grid Wall',
        },
        category: {
          es: 'Atmósfera íntima',
          en: 'Intimate dining',
        },
        description: {
          es: 'Espacio de desayunador con mesa circular de mármol y sillones tapizados en terciopelo terracota, bajo plafón circular con luz indirecta y muro de herrería con lino y espejos de piso a techo.',
          en: 'Intimate breakfast nook with a round marble table and terracotta velvet armchairs under a cove-lit circular ceiling, framed by a blackened steel, linen, and full-height mirror partition.',
        },
        image: '/assets/sile/desayunador_final.webp',
        imageAlt: {
          es: 'Desayunador de SILÉ con mesa circular de mármol, sillas terracota y muro reticulado de espejos',
          en: 'SILÉ breakfast nook with round marble table, terracotta velvet chairs, and gridded mirror wall',
        },
        stageFit: 'contain',
      },
      {
        id: 'sile-recibidor',
        title: {
          es: 'Recibidor a Doble Altura',
          en: 'Double-Height Entry Foyer',
        },
        category: {
          es: 'Bienvenida residencial',
          en: 'Residential arrival',
        },
        description: {
          es: 'Vestíbulo de acceso a doble altura con muros en estuco cálido, mesa escultórica de nogal, mueble de guardado empotrado en encino claro, luminarias colgantes en cascada y obra pictórica.',
          en: 'Double-height arrival foyer featuring warm mineral plaster walls, sculptural walnut entry table, recessed oak storage cabinet, cascading glass pendants, and contemporary artwork.',
        },
        image: '/assets/sile/recibidor.webp',
        imageAlt: {
          es: 'Recibidor a doble altura de SILÉ con mesa circular de nogal, lámparas colgantes y cuadro de arte',
          en: 'SILÉ double-height foyer with round walnut table, cascading glass pendants, and artwork',
        },
        stageFit: 'contain',
      },
      {
        id: 'sile-terraza-frontal',
        title: {
          es: 'Terraza Frontal y Vínculo Interior-Exterior',
          en: 'Front Terrace & Indoor-Outdoor Link',
        },
        category: {
          es: 'Estancia exterior',
          en: 'Outdoor lounge',
        },
        description: {
          es: 'Terraza cubierta en piedra oscura veteada con sillones de madera y cordón azul cobalto que dialogan a través de ventanales y cortinajes traslúcidos con el comedor y la sala principal.',
          en: 'Covered front terrace in dark veined stone with timber-and-cobalt rope lounge chairs opening through full-height glazing and sheer curtains into the dining and living rooms.',
        },
        image: '/assets/sile/terraza_frontal_final.webp',
        imageAlt: {
          es: 'Terraza frontal de SILÉ con sillones de madera y vista hacia el comedor y la sala a través de ventanales',
          en: 'SILÉ front terrace with timber lounge chairs looking through floor-to-ceiling glazing into the dining room',
        },
      },
      {
        id: 'sile-terraza-trasera',
        title: {
          es: 'Terraza Trasera y Sala de Descanso',
          en: 'Rear Terrace & Lounge Daybed',
        },
        category: {
          es: 'Descanso y textura',
          en: 'Rest & materiality',
        },
        description: {
          es: 'Rincón sereno de descanso exterior resuelto con sillón bajo de lino sobre zoclo de piedra natural, espejo enmarcado en ratán tejido, arbotantes de latón acanalado y plafón de madera oscura.',
          en: 'Serene rear terrace lounge featuring a low-profile linen daybed atop a stone plinth, woven rattan mirror, fluted brass wall sconces, and a warm dark timber soffit.',
        },
        image: '/assets/sile/terraza_trasera.webp',
        imageAlt: {
          es: 'Terraza trasera de SILÉ con sillón bajo de lino sobre piedra, espejo de ratán y arbotantes cálidos',
          en: 'SILÉ rear terrace with low linen daybed on stone plinth, rattan mirror, and warm brass sconces',
        },
      },
    ],
  },
  {
    id: 'tecnomodulare',
    title: 'TECNOMODULARE',
    location: 'Monterrey, N.L.',
    year: 2025,
    areaSqm: 'Carpintería y mobiliario modular',
    typologyKey: 'residential',
    typology: {
      es: 'Interiorismo / Mobiliario Modular',
      en: 'Interior Design / Modular Millwork',
    },
    status: {
      es: 'Obra y diseño ejecutivo',
      en: 'Built & executive detailing',
    },
    summary: {
      es: 'Desarrollo de mobiliario arquitectónico a medida, paneles de entretenimiento y sistemas de clósets modulares en Tecnomodulare, abarcando diseño interior, visualización 3D y planos ejecutivos listos para fabricación.',
      en: 'Custom architectural millwork, entertainment wall panels, and modular closet systems developed at Tecnomodulare, spanning interior design, 3D visualization, and fabrication-ready executive drawings.',
    },
    narrative: {
      es: 'Serie de proyectos residenciales y prototipos de carpintería arquitectónica desarrollados en Tecnomodulare. El alcance comprende desde el equipamiento integral de recámaras (Balzac: clóset de piso a techo, escritorio con vitrina iluminada y panel de TV) y paneles modulares de sala con mobiliario suspendido, hasta el diseño de sistemas de clósets modulares de 60 cm con iluminación LED integrada y planos ejecutivos de despiece para taller (Balzac e Isla Quiroga).',
      en: 'A series of residential commissions and architectural millwork prototypes developed at Tecnomodulare. The scope spans full bedroom systems (Balzac: floor-to-ceiling closet, illuminated display desk, and TV wall panel), living room modular media walls with floating cabinetry, and 60 cm modular closet systems with integrated LED lighting alongside shop-ready executive drawings (Balzac and Isla Quiroga).',
    },
    climateStrategy: {
      es: 'Iluminación LED lineal cálida integrada en repisas, rieles verticales y zoclos, reduciendo deslumbramiento y acentuando la lectura tectónica de las vetas y texturas.',
      en: 'Warm linear LED lighting integrated into shelves, vertical rails, and plinths, minimizing glare while accentuating wood grain and material texture.',
    },
    materials: {
      es: 'Enchapados de nogal y encino natural, melaminas arquitectónicas texturizadas, perfiles de aluminio negro anodizado, vidrio ahumado y herrajes de cierre suave.',
      en: 'Natural walnut and oak veneers, textured architectural laminates, black anodized aluminum profiles, smoked glass, and soft-close European hardware.',
    },
    structuralSystem: {
      es: 'Sistema modular autoportante con cremalleras ocultas, bastidores metálicos ligeros y fijaciones calibradas a módulos de 60 cm para fabricación CNC e instalación limpia en obra.',
      en: 'Self-supporting modular system with concealed standards, lightweight aluminum frames, and 60 cm grid modules engineered for CNC fabrication and clean on-site assembly.',
    },
    image: '/assets/tecnomodulare/balzac_closet_nino.webp',
    imageAlt: {
      es: 'Recámara Balzac diseñada en Tecnomodulare con clóset de nogal de piso a techo, panel de TV con repisas LED y lámparas colgantes',
      en: 'Balzac bedroom designed at Tecnomodulare with floor-to-ceiling walnut closet, LED-lit TV panel, and globe pendants',
    },
    executivePlans: [
      {
        label: {
          es: 'Planos ejecutivos — Balzac',
          en: 'Executive drawings — Balzac',
        },
        url: '/assets/tecnomodulare/Planos_Ejecutivos_BALZAC.pdf',
        note: {
          es: '5 láminas · PDF',
          en: '5 sheets · PDF',
        },
      },
      {
        label: {
          es: 'Planos ejecutivos — Isla Quiroga',
          en: 'Executive drawings — Isla Quiroga',
        },
        url: '/assets/tecnomodulare/Planos_Ejecutivos_QUIROGA.pdf',
        note: {
          es: '2 láminas · PDF',
          en: '2 sheets · PDF',
        },
      },
    ],
    monograph: {
      subtitle: {
        es: 'Carpintería Arquitectónica, Paneles y Sistemas Modulares',
        en: 'Architectural Millwork, Media Panels & Modular Closet Systems',
      },
      coordinates: 'Monterrey, N.L. · Diseño Ejecutivo & Fabricación Modular',
      concept: {
        tag: {
          es: 'Enfoque · Precisión Modular',
          en: 'Approach · Modular Precision',
        },
        headline: {
          es: 'Sistemas repetibles con acabado de carpintería a medida',
          en: 'Repeatable modular systems with bespoke millwork finish',
        },
        description: {
          es: 'Cada pieza equilibra la eficiencia industrial del mobiliario modular con la calidez del interiorismo residencial: juntas ocultas, iluminación integrada y modulación limpia para una ejecución exacta en obra.',
          en: 'Each piece balances the industrial precision of modular millwork with residential warmth—concealed joinery, integrated lighting, and clean grid modulation for exact on-site execution.',
        },
      },
      researchInsight: {
        tag: {
          es: 'Documentación · Despiece Ejecutivo',
          en: 'Documentation · Fabrication Drawings',
        },
        headline: {
          es: 'Planos listos para fabricación e instalación',
          en: 'Drawings engineered for shop fabrication and installation',
        },
        description: {
          es: 'Los proyectos se acompañan de planos ejecutivos acotados —tanto para el equipamiento completo de Balzac como para la Isla Quiroga (plantas y alzado frontal unificados)— disponibles en pestañas independientes.',
          en: 'Commissions are backed by dimensioned executive drawings—covering both the full Balzac suite and the unified Isla Quiroga island plans and front elevation—accessible in separate tabs.',
        },
      },
      programZones: [
        {
          code: '01',
          name: { es: 'Recámara Balzac', en: 'Balzac Suite' },
          detail: {
            es: 'Clóset en nogal oscuro, escritorio con vitrina coleccionable y panel de TV con repisas LED.',
            en: 'Dark walnut closet, lit display desk, and floating TV console with illuminated shelves.',
          },
        },
        {
          code: '02',
          name: { es: 'Paneles SAQ', en: 'SAQ Media Panels' },
          detail: {
            es: 'Muros de entretenimiento en madera clara y lambrín acanalado con escritorio integrado.',
            en: 'Light oak and fluted timber media walls paired with floating consoles and desks.',
          },
        },
        {
          code: '03',
          name: { es: 'Clósets Modulares', en: 'Modular Closets' },
          detail: {
            es: 'Prototipos en acabados claro y oscuro y sistema modular de 60 cm con luz vertical.',
            en: 'Light and dark system prototypes plus 60 cm modular closet with vertical LED rails.',
          },
        },
        {
          code: '04',
          name: { es: 'Planos Ejecutivos', en: 'Executive Drawings' },
          detail: {
            es: 'Documentación constructiva detallada para Balzac (5 láminas) e Isla Quiroga (2 láminas).',
            en: 'Detailed construction documentation for Balzac (5 sheets) and Isla Quiroga (2 sheets).',
          },
        },
      ],
    },
    areas: [
      {
        id: 'tecno-balzac-closet',
        title: {
          es: 'Balzac — Clóset y Recámara',
          en: 'Balzac — Bedroom & Closet',
        },
        category: {
          es: 'Portada · Proyecto Balzac',
          en: 'Cover · Balzac Project',
        },
        description: {
          es: 'Clóset de piso a techo en nogal oscuro con jaladeras ocultas integradas en el frente, acompañado de iluminación colgante cálida, plafón con rieles empotrados y panel de entretenimiento.',
          en: 'Floor-to-ceiling dark walnut closet with recessed integrated pulls, paired with warm globe pendants, recessed track ceiling, and floating media wall.',
        },
        image: '/assets/tecnomodulare/balzac_closet_nino.webp',
        imageAlt: {
          es: 'Recámara Balzac con clóset de nogal de piso a techo, panel de TV e iluminación cálida',
          en: 'Balzac bedroom with floor-to-ceiling walnut closet, TV panel, and warm lighting',
        },
      },
      {
        id: 'tecno-balzac-escritorio',
        title: {
          es: 'Balzac — Escritorio y Vitrina Iluminada',
          en: 'Balzac — Desk & Illuminated Display',
        },
        category: {
          es: 'Proyecto Balzac · Estudio',
          en: 'Balzac Project · Study',
        },
        description: {
          es: 'Módulo de estudio hecho a medida con escritorio corrido, cajonera integrada, librero con puertas de vidrio ahumado y nichos superiores retroiluminados con LED para exhibición.',
          en: 'Custom study unit combining a continuous desk, integrated drawers, smoked-glass bookcase doors, and LED-backlit upper display cubbies.',
        },
        image: '/assets/tecnomodulare/balzac_escritorio_nino.webp',
        imageAlt: {
          es: 'Escritorio a medida en recámara Balzac con vitrina acristalada y nichos superiores iluminados',
          en: 'Custom desk in Balzac bedroom with glass display cabinet and illuminated upper cubbies',
        },
      },
      {
        id: 'tecno-balzac-panel-tv',
        title: {
          es: 'Balzac — Panel TV y Repisas LED',
          en: 'Balzac — TV Panel & LED Shelves',
        },
        category: {
          es: 'Proyecto Balzac · Entretenimiento',
          en: 'Balzac Project · Media wall',
        },
        description: {
          es: 'Muro de entretenimiento en acabado mate tono tabaco con acento vertical acanalado, consola flotante de tres cajones y repisas voladas con luz LED lineal cálida.',
          en: 'Matte taupe entertainment wall featuring fluted vertical accenting, a three-drawer floating console, and cantilevered shelves with warm linear LED lighting.',
        },
        image: '/assets/tecnomodulare/balzac_panel_tv.webp',
        imageAlt: {
          es: 'Panel de TV Balzac en tono café mate con lambrín acanalado, consola flotante y repisas iluminadas',
          en: 'Balzac TV wall panel in matte brown with fluted accent, floating console, and lit shelves',
        },
      },
      {
        id: 'tecno-panel-sala',
        title: {
          es: 'SAQ — Panel de Sala Principal',
          en: 'SAQ — Main Living Media Panel',
        },
        category: {
          es: 'Paneles modulares',
          en: 'Modular panels',
        },
        description: {
          es: 'Panel modular de piso a techo en madera de encino natural con entrecalle sutil y consola suspendida en negro mate, flanqueado por ventanales de altura completa y concreto aparente.',
          en: 'Floor-to-ceiling modular natural oak media panel with subtle shadow reveals and a matte-black floating console, flanked by full-height windows and exposed concrete.',
        },
        image: '/assets/tecnomodulare/saq_panel_sala.webp',
        imageAlt: {
          es: 'Panel modular de TV en madera de encino claro y consola negra flotante en sala principal',
          en: 'Modular light oak TV wall panel with floating matte-black console in main living room',
        },
      },
      {
        id: 'tecno-panel-tv-sec',
        title: {
          es: 'SAQ — Panel TV Secundaria y Escritorio',
          en: 'SAQ — Secondary TV Panel & Desk',
        },
        category: {
          es: 'Paneles modulares',
          en: 'Modular panels',
        },
        description: {
          es: 'Composición asimétrica que integra lambrín vertical de nogal, panel liso en tono arena con entrecalles negras, escritorio volado, consola continua y torre lateral de repisas iluminadas.',
          en: 'Asymmetric composition combining fluted walnut paneling, sand-toned matte wall panels with black reveals, cantilevered desk, continuous console, and lit side shelving tower.',
        },
        image: '/assets/tecnomodulare/saq_panel_tv_secundaria.webp',
        imageAlt: {
          es: 'Panel de TV secundaria con lambrín de nogal, escritorio integrado y mueble lateral iluminado',
          en: 'Secondary TV wall with walnut slat panel, integrated desk, and illuminated side tower',
        },
      },
      {
        id: 'tecno-aplicacion-closet',
        title: {
          es: 'Aplicación de Sistema Modular — Muro y Nicho',
          en: 'Modular System Application — Wall & Niche',
        },
        category: {
          es: 'Clóset y paneles modulares',
          en: 'Modular closet & wall systems',
        },
        description: {
          es: 'Aplicación arquitectónica del sistema de paneles en madera de nogal con perfil perimetral retroiluminado en plafón y zoclo, enmarcando un nicho central con espejo circular y consola flotante.',
          en: 'Architectural wall application of walnut modular panels with top and bottom perimeter LED coves framing a central textured niche with circular mirror and floating credenza.',
        },
        image: '/assets/tecnomodulare/aplicacion_closet_modular.webp',
        imageAlt: {
          es: 'Aplicación arquitectónica de muro modular en nogal con iluminación perimetral y nicho central con espejo',
          en: 'Architectural walnut modular wall system with perimeter lighting and central mirror niche',
        },
      },
      {
        id: 'tecno-prototipo-1',
        title: {
          es: 'Prototipo Clóset Modular — Versión Clara',
          en: 'Modular Closet Prototype — Light Edition',
        },
        category: {
          es: 'Desarrollo de producto',
          en: 'Product prototyping',
        },
        description: {
          es: 'Sistema de vestidor abierto sobre paneles claros texturizados, configurando repisas en nogal, barras metálicas negras, zapateras inclinadas, módulos de cajones con frente acristalado y cajonera lateral.',
          en: 'Open walk-in closet system mounted on light textured wall panels, integrating walnut shelves, black hanging rails, angled shoe trays, glass-front drawers, and side chest.',
        },
        image: '/assets/tecnomodulare/prototipo_closet_modular_1.webp',
        imageAlt: {
          es: 'Prototipo de clóset modular en versión clara con paneles beige, repisas de madera y cajones oscuros',
          en: 'Light edition modular closet prototype with beige panels, timber shelves, and dark drawer units',
        },
      },
      {
        id: 'tecno-prototipo-2',
        title: {
          es: 'Prototipo Clóset Modular — Versión Oscura LED',
          en: 'Modular Closet Prototype — Dark LED Edition',
        },
        category: {
          es: 'Desarrollo de producto',
          en: 'Product prototyping',
        },
        description: {
          es: 'Versión nocturna del sistema modular en acabado gris grafito y madera ahumada, potenciada con iluminación LED indirecta superior e inferior que otorga ligereza flotante al vestidor.',
          en: 'Evening dark-edition modular closet in graphite matte and smoked timber, enhanced by upper and lower indirect LED coves giving the dressing wall a floating presence.',
        },
        image: '/assets/tecnomodulare/prototipo_closet_modular_2.webp',
        imageAlt: {
          es: 'Prototipo de clóset modular en acabado grafito oscuro con iluminación LED indirecta superior e inferior',
          en: 'Dark graphite modular closet prototype with indirect upper and lower LED lighting',
        },
      },
      {
        id: 'tecno-closet-60cm',
        title: {
          es: 'Clóset Modular 60 cm — Sistema Iluminado',
          en: '60 cm Modular Closet — Lit Rail System',
        },
        category: {
          es: 'Sistema modular 60 cm',
          en: '60 cm modular system',
        },
        description: {
          es: 'Vestidor estructurado en módulos repetibles de 60 cm con perfiles verticales luminosos de piso a techo, cajoneras flotantes en nogal, zapateras abiertas y zona central de guardado.',
          en: 'Dressing system organized on repeatable 60 cm bays with full-height illuminated vertical standards, floating walnut drawer blocks, open shoe shelves, and central storage.',
        },
        image: '/assets/tecnomodulare/closet_60cm_render.webp',
        imageAlt: {
          es: 'Clóset modular de 60 cm con rieles verticales iluminados con LED, cajoneras flotantes de nogal y repisas',
          en: '60 cm modular closet with LED-illuminated vertical rails, floating walnut drawers, and shelving',
        },
      },
    ],
  },
  {
    id: 'uanl-planeacion-urbana',
    title: 'UANL — Planeación Urbana (DPOEEU)',
    location: 'San Nicolás de los Garza, N.L.',
    year: 2025,
    areaSqm: 'Servicio social · Obra institucional',
    typologyKey: 'commercial',
    typology: {
      es: 'Institucional / Planeación Urbana e Interiorismo',
      en: 'Institutional / Urban Planning & Interiors',
    },
    status: {
      es: 'Servicio Social · DPOEEU UANL',
      en: 'Social Service · UANL DPOEEU',
    },
    summary: {
      es: 'Trabajos desarrollados durante el periodo de servicio social en el Departamento de Planeación Urbana de la UANL (DPOEEU), abarcando el diseño interior y visualización de sus oficinas institucionales así como la elaboración de planos ejecutivos para infraestructura universitaria.',
      en: 'Works developed during the social service period at the UANL Urban Planning Department (DPOEEU), spanning interior design and visualization of its institutional offices alongside executive drawings for university infrastructure.',
    },
    narrative: {
      es: 'Durante el servicio social en el Departamento de Planeación Urbana de la Universidad Autónoma de Nuevo León (DPOEEU), se desarrolló la propuesta integral de interiorismo para las nuevas oficinas de planeación —articulando planta operativa abierta, pizarrones técnicos, zona lounge, sala de juntas acristalada, estación de café y auditorio bajo un plafón reticular de madera con iluminación LED lineal— junto con documentación técnica ejecutiva para distintos planteles y edificios universitarios (trazo y topografía, arquitectura, cimentación, acabados y plafones).',
      en: 'During social service at the Urban Planning Department of the Autonomous University of Nuevo León (DPOEEU), a comprehensive interior design proposal was developed for the planning offices—combining an open technical studio, pin-up boards, informal lounge, glazed meeting room, coffee bar, and auditorium beneath a signature illuminated wood waffle ceiling—alongside executive CAD documentation across university facilities (site grading and topography, architectural plans, foundations, finishes, and reflected ceilings).',
    },
    climateStrategy: {
      es: 'Iluminación LED lineal continua integrada al plafón reticular de madera para distribución lumínica uniforme en estaciones técnicas, acústica en alfombra modular y transparencia interior para aprovechamiento de luz natural.',
      en: 'Continuous linear LED lighting integrated into the timber waffle ceiling for glare-free task illumination, acoustic modular carpeting, and glazed partitions maximizing daylight penetration.',
    },
    materials: {
      es: 'Plafón reticular en chapa de madera natural con perfiles LED empotrados, cancelería de vidrio templado, columnas metálicas en acabado grafito, carpintería de madera y acentos cromáticos institucionales UANL.',
      en: 'Natural timber veneer waffle ceiling with recessed LED channels, frameless tempered glazing, graphite-finished steel columns, custom wood cabinetry, and UANL institutional color accents.',
    },
    structuralSystem: {
      es: 'Adecuación interior corporativa sobre marcos estructurales existentes con plafón suspendido modular y canceles autoportantes, complementada por planos ejecutivos de cimentación, topografía y acabados para obra universitaria.',
      en: 'Corporate interior fit-out within existing structural frames featuring a suspended modular waffle ceiling and glazed partitions, paired with foundation, topographic, and finishes executive drawings for university buildings.',
    },
    image: '/assets/servicio-social-uanl/oficinas_escena_12.webp',
    imageAlt: {
      es: 'Planta abierta de las oficinas DPOEEU UANL con plafón reticular de madera e iluminación LED lineal, estaciones de trabajo y zona lounge',
      en: 'Open floorplate of UANL DPOEEU offices featuring illuminated timber waffle ceiling, workstations, and collaborative lounge',
    },
    executivePlans: [
      {
        label: {
          es: 'Demolición y remoción de árboles - Prepa 6',
          en: 'Demolition & Tree Removal - Prepa 6',
        },
        url: '/assets/servicio-social-uanl/trazo_topografia_prepa_6.pdf',
        note: { es: 'Plano · PDF', en: 'Sheet · PDF' },
      },
      {
        label: {
          es: 'Mobiliario E1 - Planta Baja',
          en: 'Furniture Layout E1 - Ground Floor',
        },
        url: '/assets/servicio-social-uanl/planta_arquitectonica_e1.pdf',
        note: { es: 'Plano · PDF', en: 'Sheet · PDF' },
      },
      {
        label: {
          es: 'Planta de Cimentación',
          en: 'Foundation Plan',
        },
        url: '/assets/servicio-social-uanl/planta_cimentacion.pdf',
        note: { es: 'Plano · PDF', en: 'Sheet · PDF' },
      },
      {
        label: {
          es: 'Plano de Acabados',
          en: 'Finishes Plan',
        },
        url: '/assets/servicio-social-uanl/acabados_e4.pdf',
        note: { es: 'Plano · PDF', en: 'Sheet · PDF' },
      },
      {
        label: {
          es: 'Tabla General de Acabados',
          en: 'General Finishes Schedule',
        },
        url: '/assets/servicio-social-uanl/tabla_general_acabados.pdf',
        note: { es: 'Plano · PDF', en: 'Sheet · PDF' },
      },
      {
        label: {
          es: 'Plafones Nivel 2',
          en: 'Level 2 Reflected Ceiling',
        },
        url: '/assets/servicio-social-uanl/plafones_n2_e2.pdf',
        note: { es: 'Plano · PDF', en: 'Sheet · PDF' },
      },
    ],
    monograph: {
      subtitle: {
        es: 'Servicio Social · Departamento de Planeación Urbana UANL',
        en: 'Social Service · UANL Urban Planning Department',
      },
      coordinates: 'Ciudad Universitaria · San Nicolás de los Garza, N.L.',
      concept: {
        tag: {
          es: 'Interiorismo Institucional · Oficinas DPOEEU',
          en: 'Institutional Interiors · DPOEEU Offices',
        },
        headline: {
          es: 'Taller contemporáneo para la planeación del campus universitario',
          en: 'Contemporary studio for university campus planning',
        },
        description: {
          es: 'El rediseño transforma las oficinas en un entorno colaborativo y luminoso, unificado por un plafón reticular de madera con LED lineal que ordena las áreas operativas, salas de juntas, café y auditorio institucional.',
          en: 'The redesign transforms the offices into a bright collaborative studio unified by a linear-LED timber waffle ceiling organizing workstations, meeting rooms, coffee bar, and institutional auditorium.',
        },
      },
      researchInsight: {
        tag: {
          es: 'Planos Ejecutivos · Infraestructura UANL',
          en: 'Executive Drawings · UANL Infrastructure',
        },
        headline: {
          es: 'Documentación técnica multi-disciplinaria para obra universitaria',
          en: 'Multidisciplinary technical documentation for university facilities',
        },
        description: {
          es: 'Participación directa en el desarrollo de planimetría ejecutiva para distintos campus y dependencias de la UANL, cubriendo trazo y topografía, arquitectura, cimentación, plafones y cuadros generales de acabados.',
          en: 'Direct participation in executive CAD documentation across UANL campuses and facilities, covering site topography, architectural layouts, foundations, reflected ceilings, and finishes schedules.',
        },
      },
      programZones: [
        {
          code: '01',
          name: { es: 'Planta Operativa', en: 'Open Studio' },
          detail: {
            es: 'Estaciones de trabajo técnicas, pizarrones de revisión de detalles y archivo de planos.',
            en: 'Technical workstations, architectural detail whiteboards, and plan archive.',
          },
        },
        {
          code: '02',
          name: { es: 'Lounge y Café', en: 'Lounge & Coffee Bar' },
          detail: {
            es: 'Áreas informales con identidad cromática UANL y barra de café equipada.',
            en: 'Informal seating zones with UANL color accents and equipped coffee station.',
          },
        },
        {
          code: '03',
          name: { es: 'Sala de Juntas y Auditorio', en: 'Meeting & Auditorium' },
          detail: {
            es: 'Sala acristalada y auditorio institucional con emblema UANL para presentaciones.',
            en: 'Glazed conference room and institutional auditorium with UANL emblem for presentations.',
          },
        },
        {
          code: '04',
          name: { es: 'Planimetría Ejecutiva', en: 'Executive Plans' },
          detail: {
            es: 'Seis planos ejecutivos en PDF de topografía, arquitectura, cimentación, acabados y plafones.',
            en: 'Six executive PDF sheets covering topography, architecture, foundations, finishes, and ceilings.',
          },
        },
      ],
    },
    areas: [
      {
        id: 'ss-oficinas-planta-abierta',
        title: {
          es: 'Planta Abierta y Zona Colaborativa',
          en: 'Open Floorplate & Collaborative Zone',
        },
        category: {
          es: 'Portada · Oficinas DPOEEU',
          en: 'Cover · DPOEEU Offices',
        },
        description: {
          es: 'Vista general del estudio de planeación unificado por un plafón reticular de madera con iluminación LED lineal, integrando estaciones técnicas, columnas grafito y área lounge con acentos institucionales.',
          en: 'Overview of the planning studio unified by a linear-LED wood waffle ceiling, integrating technical workstations, graphite columns, and an institutional lounge.',
        },
        image: '/assets/servicio-social-uanl/oficinas_escena_12.webp',
        imageAlt: {
          es: 'Vista general de oficinas DPOEEU UANL con plafón reticular de madera iluminado y estaciones de trabajo',
          en: 'Overview of UANL DPOEEU offices with illuminated timber waffle ceiling and workstations',
        },
      },
      {
        id: 'ss-oficinas-estaciones',
        title: {
          es: 'Área Operativa y Pizarrones Técnicos',
          en: 'Workstations & Technical Pin-Up Boards',
        },
        category: {
          es: 'Estudio de planeación',
          en: 'Planning studio',
        },
        description: {
          es: 'Módulos de trabajo técnico equipados con divisores acústicos en azul institucional y pizarrones móviles para revisión de cortes, detalles constructivos y seguimiento de obra.',
          en: 'Technical workbenches equipped with institutional blue acoustic dividers and mobile whiteboards for reviewing architectural sections, details, and site progress.',
        },
        image: '/assets/servicio-social-uanl/oficinas_escena_02.webp',
        imageAlt: {
          es: 'Estaciones de trabajo en oficinas DPOEEU UANL con pizarrones de detalles arquitectónicos',
          en: 'Workstations at UANL DPOEEU offices with architectural detail whiteboards',
        },
      },
      {
        id: 'ss-oficinas-eje',
        title: {
          es: 'Eje Operativo y Archivo de Planos',
          en: 'Studio Spine & Plan Archive',
        },
        category: {
          es: 'Circulación y archivo',
          en: 'Circulation & archive',
        },
        description: {
          es: 'Perspectiva longitudinal del área operativa rematada por una mampara reticular de madera y vidrio que enmarca el archivo técnico y las áreas de coordinación.',
          en: 'Axial view along the operational floorplate culminating in a timber-and-glass grid partition framing the technical plan archive and coordination rooms.',
        },
        image: '/assets/servicio-social-uanl/oficinas_escena_03.webp',
        imageAlt: {
          es: 'Eje longitudinal de las oficinas DPOEEU hacia la mampara de madera y archivo técnico',
          en: 'Longitudinal view of DPOEEU offices toward the timber grid partition and technical archive',
        },
      },
      {
        id: 'ss-oficinas-lounge',
        title: {
          es: 'Zona Lounge y Acceso Institucional',
          en: 'Informal Lounge & Institutional Entry',
        },
        category: {
          es: 'Colaboración informal',
          en: 'Informal collaboration',
        },
        description: {
          es: 'Espacio flexible de trabajo informal y lectura con mobiliario suave en tonos azul y amarillo UANL, adyacente al acceso acristalado con gráfica institucional del departamento.',
          en: 'Flexible informal work and reading lounge with soft seating in UANL blue and yellow tones beside the glazed institutional entry.',
        },
        image: '/assets/servicio-social-uanl/oficinas_escena_05.webp',
        imageAlt: {
          es: 'Zona lounge colaborativa en oficinas DPOEEU junto al muro acristalado institucional',
          en: 'Collaborative lounge area at DPOEEU offices beside the glazed institutional corridor',
        },
      },
      {
        id: 'ss-oficinas-juntas',
        title: {
          es: 'Sala de Juntas Acristalada',
          en: 'Glazed Conference Room',
        },
        category: {
          es: 'Coordinación y juntas',
          en: 'Meetings & coordination',
        },
        description: {
          es: 'Sala de reuniones delimitada por canceles de vidrio templado sin marcos que conservan la amplitud visual y la continuidad del plafón reticular iluminado hacia el estudio principal.',
          en: 'Conference room enclosed by frameless tempered glass partitions preserving visual openness and the continuity of the illuminated timber waffle ceiling.',
        },
        image: '/assets/servicio-social-uanl/oficinas_escena_11.webp',
        imageAlt: {
          es: 'Sala de juntas acristalada de DPOEEU UANL con mesa blanca y vista hacia el área operativa',
          en: 'Glazed conference room at UANL DPOEEU with white meeting table overlooking the main studio',
        },
      },
      {
        id: 'ss-oficinas-cafe',
        title: {
          es: 'Estación de Café y Break',
          en: 'Coffee Bar & Break Station',
        },
        category: {
          es: 'Servicio y descanso',
          en: 'Amenity & break',
        },
        description: {
          es: 'Barra de café empotrada con cubierta pétrea oscura, repisas de madera retroiluminadas con LED, alacena superior de vidrio ahumado y refrigeradores integrados junto a la sala de trabajo.',
          en: 'Recessed coffee station with dark stone counter, LED-backlit timber shelving, smoked-glass upper cabinet, and built-in chillers next to the meeting area.',
        },
        image: '/assets/servicio-social-uanl/oficinas_escena_08.webp',
        imageAlt: {
          es: 'Estación de café en oficinas DPOEEU con repisas de madera iluminadas y cubierta oscura',
          en: 'Coffee bar station at DPOEEU offices with backlit wood shelving and dark stone counter',
        },
      },
      {
        id: 'ss-oficinas-auditorio',
        title: {
          es: 'Auditorio y Sala de Presentaciones',
          en: 'Institutional Auditorium & Presentation Hall',
        },
        category: {
          es: 'Divulgación y sesiones',
          en: 'Presentations & briefings',
        },
        description: {
          es: 'Salón de presentaciones y sesiones institucionales con sillería en madera clara, emblema de la UANL tallado en madera y cielo artesonado con iluminación lineal continua.',
          en: 'Presentation and briefing hall furnished with light timber seating, a carved wooden UANL emblem, and a bright coffered wood ceiling with continuous linear lighting.',
        },
        image: '/assets/servicio-social-uanl/oficinas_escena_14.webp',
        imageAlt: {
          es: 'Auditorio de oficinas DPOEEU UANL con sillería de madera clara, emblema UANL y plafón reticular',
          en: 'Auditorium at UANL DPOEEU offices with light wood chairs, UANL emblem, and coffered LED ceiling',
        },
      },
    ],
  },
];

export const ARCHIVE_WORKS: ArchiveWork[] = [
  {
    id: 'work-umbra',
    name: 'UMBRA',
    location: 'Valle Oriente, Monterrey, N.L.',
    typologyKey: 'commercial',
    typology: { es: 'Salud Mental / Comunitario', en: 'Mental Health / Community' },
    statusKey: 'executive',
    status: { es: 'Proyecto integral', en: 'Integral project' },
    areaSqm: '10,911.70 m²',
    year: 2026,
    technicalBrief: {
      es: 'Centro integral eco-brutalista para la salud mental y bienestar comunitario en Zona Valle Oriente: Clínica, Foro, Talleres y Residencias diseñados desde la estética como condición terapéutica.',
      en: 'Eco-brutalist integral center for mental health and community well-being in Valle Oriente: Clinic, Forum, Workshops, and Residences shaped by aesthetics as a therapeutic condition.',
    },
    deliverables: {
      es: 'Investigación Espacial · Diseño Arquitectónico · Interiorismo · Arch-Viz',
      en: 'Spatial Research · Architectural Design · Interiors · Arch-Viz',
    },
    featuredProjectId: 'umbra',
  },
  {
    id: 'work-uanl-cids',
    name: 'UANL — Centro de Investigación para el Desarrollo Sustentable',
    location: 'San Nicolás de los Garza, N.L.',
    typologyKey: 'mixed',
    typology: {
      es: 'Educativo / Investigación Sustentable',
      en: 'Educational / Sustainable Research',
    },
    statusKey: 'executive',
    status: {
      es: 'Proyecto urbano-arquitectónico',
      en: 'Urban-architectural project',
    },
    areaSqm: '5,200 m²',
    year: 2025,
    technicalBrief: {
      es: 'Planificación integral y diseño bioclimático del centro de investigación sustentable UANL con macro cruce peatonal, micro-paradas vegetales, huerto comunitario y reactivación comercial.',
      en: 'Comprehensive master plan and bioclimatic design for the UANL sustainable development research center with pedestrian macro-crossing, green transit micro-stops, community garden, and commercial reactivation.',
    },
    deliverables: {
      es: 'Plan Maestro Urbano · Diseño Arquitectónico · Bioclimática · Arch-Viz',
      en: 'Urban Master Plan · Architectural Design · Bioclimatics · Arch-Viz',
    },
    featuredProjectId: 'uanl-cids',
  },
  {
    id: 'work-distrito-uni-juarez',
    name: 'DISTRITO UNI — JUÁREZ',
    location: 'Valle Condesa, Juárez, N.L.',
    typologyKey: 'mixed',
    typology: {
      es: 'Urbanismo / Distrito Universitario',
      en: 'Urbanism / University District',
    },
    statusKey: 'executive',
    status: {
      es: '1er Lugar · Hábitat FARQ 2024',
      en: '1st Place · Hábitat FARQ 2024',
    },
    areaSqm: '331+ ha',
    year: 2024,
    technicalBrief: {
      es: 'Ganador del 1er Lugar en el concurso Hábitat FARQ 2024. Plan maestro urbano para el Distrito Universitario UANL Campus Juárez en Valle Condesa con vivienda social, comercio, ciclovías y transporte eléctrico.',
      en: '1st Place winner at the Hábitat FARQ 2024 competition. Urban master plan for UANL Campus Juárez University District in Valle Condesa with social housing, commerce, bike lanes, and electric transit.',
    },
    deliverables: {
      es: 'Plan Maestro Urbano · Diseño de Espacio Público · Movilidad · Arch-Viz',
      en: 'Urban Master Plan · Public Realm Design · Mobility · Arch-Viz',
    },
    featuredProjectId: 'distrito-uni-juarez',
  },
  {
    id: 'work-misiones',
    name: 'Casa Las Misiones',
    location: 'Santiago, N.L.',
    typologyKey: 'residential',
    typology: { es: 'Residencial', en: 'Residential' },
    statusKey: 'construction',
    status: { es: 'En obra', en: 'Under construction' },
    areaSqm: '720 m²',
    year: 2026,
    technicalBrief: {
      es: 'Diseño arquitectónico, proyecto ejecutivo completo y supervisión de obra en terreno con pendiente boscosa.',
      en: 'Full architectural design, executive construction documents, and on-site supervision on a wooded foothill lot.',
    },
    deliverables: {
      es: 'Proyecto Arquitectónico · Proyecto Ejecutivo · Dirección de Obra',
      en: 'Architectural Design · Executive Drawings · Construction Management',
    },
  },
  {
    id: 'work-sierra-madre',
    name: 'Casa Sierra Madre',
    location: 'San Pedro Garza García, N.L.',
    typologyKey: 'residential',
    typology: { es: 'Residencial', en: 'Residential' },
    statusKey: 'completed',
    status: { es: 'Construido', en: 'Completed' },
    areaSqm: '580 m²',
    year: 2025,
    technicalBrief: {
      es: 'Vivienda de concreto aparente postensado con volado panorámico de 4.8 m hacia la Sierra Madre Oriental.',
      en: 'Post-tensioned board-formed concrete residence with a 4.8 m panoramic cantilever facing the Sierra Madre.',
    },
    deliverables: {
      es: 'Proyecto Integral · Interiorismo · Paisajismo Xerófilo',
      en: 'Full Architectural Scope · Interiors · Xeriscape Landscape',
    },
  },
  {
    id: 'work-valle-poniente',
    name: 'Residencia Valle Poniente',
    location: 'Valle Poniente, N.L.',
    typologyKey: 'residential',
    typology: { es: 'Residencial', en: 'Residential' },
    statusKey: 'completed',
    status: { es: 'Construido', en: 'Completed' },
    areaSqm: '640 m²',
    year: 2025,
    technicalBrief: {
      es: 'Residencia unifamiliar en torno a patio de agua central para mitigación térmica en clima semiárido.',
      en: 'Single-family courtyard residence organized around a central water court for passive thermal comfort.',
    },
    deliverables: {
      es: 'Diseño Arquitectónico · Ingeniería Estructural Coordinada · Obra',
      en: 'Architectural Design · Structural Coordination · Construction',
    },
  },
  {
    id: 'work-obispado',
    name: 'Oficinas Obispado',
    location: 'Monterrey, N.L.',
    typologyKey: 'commercial',
    typology: { es: 'Corporativo / Interiorismo', en: 'Corporate / Interiors' },
    statusKey: 'completed',
    status: { es: 'Construido', en: 'Completed' },
    areaSqm: '480 m²',
    year: 2025,
    technicalBrief: {
      es: 'Remodelación corporativa en concreto aparente, nogal americano y diseño de mobiliario a medida.',
      en: 'Corporate workspace renovation in exposed concrete, American walnut, and bespoke architectural millwork.',
    },
    deliverables: {
      es: 'Interiorismo Corporativo · Mobiliario a Medida · Supervisión',
      en: 'Corporate Interiors · Custom Millwork · Site Supervision',
    },
    featuredProjectId: 'oficinas-obispado',
  },
  {
    id: 'work-pabellon',
    name: 'Pabellón Fundidora',
    location: 'Monterrey, N.L.',
    typologyKey: 'commercial',
    typology: { es: 'Cultural / Comercial', en: 'Cultural / Commercial' },
    statusKey: 'completed',
    status: { es: 'Construido', en: 'Completed' },
    areaSqm: '1,150 m²',
    year: 2024,
    technicalBrief: {
      es: 'Estructura ligera de acero expuesto negro y basamento de concreto pigmentado para exposiciones y eventos.',
      en: 'Exposed blackened steel truss pavilion on a pigmented concrete plinth for exhibitions and cultural gatherings.',
    },
    deliverables: {
      es: 'Proyecto Arquitectónico · Proyecto Ejecutivo · Iluminación',
      en: 'Architectural Design · Executive Drawings · Lighting Design',
    },
  },
  {
    id: 'work-barrio-antiguo',
    name: 'Lofts Barrio Antiguo',
    location: 'Monterrey, N.L.',
    typologyKey: 'mixed',
    typology: { es: 'Usos Mixtos / Restauración', en: 'Mixed-Use / Restoration' },
    statusKey: 'completed',
    status: { es: 'Construido', en: 'Completed' },
    areaSqm: '890 m²',
    year: 2024,
    technicalBrief: {
      es: 'Intervención patrimonial de casona norestense con planta baja comercial y seis lofts contemporáneos en sillar y acero.',
      en: 'Heritage adaptive reuse of a historic sillar stone courtyard house into ground-floor retail and six contemporary lofts.',
    },
    deliverables: {
      es: 'Restauración Patrimonial · Proyecto Ejecutivo · Obra',
      en: 'Heritage Restoration · Executive Drawings · Construction',
    },
  },
  {
    id: 'work-carretera-nacional',
    name: 'Plaza Comercial El Uro',
    location: 'Carretera Nacional, MTY',
    typologyKey: 'mixed',
    typology: { es: 'Usos Mixtos / Comercial', en: 'Mixed-Use / Retail' },
    statusKey: 'construction',
    status: { es: 'En obra', en: 'Under construction' },
    areaSqm: '2,400 m²',
    year: 2026,
    technicalBrief: {
      es: 'Conjunto comercial peatonal de dos niveles con pórticos sombreados de concreto y plaza arborizada central.',
      en: 'Two-level pedestrian retail complex featuring deep concrete colonnades and a shaded central native-tree plaza.',
    },
    deliverables: {
      es: 'Plan Maestro · Diseño Arquitectónico · Proyecto Ejecutivo',
      en: 'Master Plan · Architectural Design · Executive Drawings',
    },
  },
  {
    id: 'work-apodaca',
    name: 'Nave Industrial Apodaca',
    location: 'Apodaca, N.L.',
    typologyKey: 'industrial',
    typology: { es: 'Industrial', en: 'Industrial' },
    statusKey: 'executive',
    status: { es: 'Proyecto ejecutivo', en: 'Executive project' },
    areaSqm: '4,200 m²',
    year: 2023,
    technicalBrief: {
      es: 'Nave logística y oficinas administrativas con fachada prefabricada de concreto acanalado e iluminación natural cenital.',
      en: 'Logistics facility and administrative headquarters with precast fluted concrete panels and zenithal daylighting.',
    },
    deliverables: {
      es: 'Proyecto Ejecutivo · Coordinación BIM · Catálogo de Conceptos',
      en: 'Executive Drawings · BIM Coordination · Cost Engineering',
    },
  },
  {
    id: 'work-arteaga',
    name: 'Refugio de Montaña Arteaga',
    location: 'Arteaga, Coahuila',
    typologyKey: 'residential',
    typology: { es: 'Residencial / Campo', en: 'Residential / Retreat' },
    statusKey: 'completed',
    status: { es: 'Construido', en: 'Completed' },
    areaSqm: '310 m²',
    year: 2023,
    technicalBrief: {
      es: 'Casa de descanso autosuficiente en piedra local, madera quemada y captación pluvial a 2,100 m s. n. m.',
      en: 'Off-grid mountain retreat crafted from local stone, charred cedar, and rainwater harvesting at 2,100 m elevation.',
    },
    deliverables: {
      es: 'Proyecto Integral · Ecotecnias · Dirección de Obra',
      en: 'Full Architectural Scope · Passive Systems · Construction Supervision',
    },
  },
];

export const PRACTICE_METRICS = [
  {
    value: '5+',
    label: { es: 'Años diseñando', en: 'Years designing' },
  },
  {
    value: 'MTY · MX',
    label: { es: 'Base en Monterrey, alcance nacional', en: 'Monterrey studio, nationwide scope' },
  },
];

export const DISCIPLINES = [
  {
    number: '01',
    title: { es: 'Diseño Arquitectónico', en: 'Architectural Design' },
    description: {
      es: 'Vivienda unifamiliar a medida, pabellones culturales y edificios comerciales concebidos desde el clima y la topografía del sitio.',
      en: 'Bespoke residences, cultural pavilions, and commercial spaces conceived from site topography and microclimate.',
    },
  },
  {
    number: '02',
    title: { es: 'Proyecto Ejecutivo y BIM', en: 'Executive Drawings & BIM' },
    description: {
      es: 'Documentación constructiva integral, coordinación de ingenierías estructurales y catálogos de obra precisos para ejecución sin sorpresas.',
      en: 'Comprehensive construction documentation, structural engineering coordination, and cost-controlled tender packages.',
    },
  },
  {
    number: '03',
    title: { es: 'Dirección de Obra e Interiorismo', en: 'Construction Management & Interiors' },
    description: {
      es: 'Supervisión arquitectónica en sitio, control de acabados aparentes y diseño de carpintería fija y mobiliario arquitectónico.',
      en: 'On-site architectural supervision, exposed material quality control, and bespoke fixed millwork.',
    },
  },
];

export const UI_COPY = {
  nav: {
    about: { es: 'Perfil', en: 'About' },
    projects: { es: 'Proyectos', en: 'Projects' },
    works: { es: 'Obras', en: 'Works' },
    contact: { es: 'Contacto', en: 'Contact' },
  },
  hero: {
    locationLine: {
      es: 'Monterrey, Nuevo León, México',
      en: 'Monterrey, Nuevo León, Mexico',
    },
    headline: {
      es: 'Espacios que dialogan con la montaña y la luz.',
      en: 'Spaces that dialogue with mountain and light.',
    },
    lead: {
      es: 'Estudio dedicado al diseño arquitectónico y de interiorismo, integrando el detalle ejecutivo y la visualización arquitectónica (arch-viz) con rigor técnico y la sensibilidad espacial.',
      en: 'Studio dedicated to architectural and interior design, integrating executive detailing and architectural visualization (arch-viz) with technical rigor and spatial sensitivity.',
    },
    primaryCta: { es: 'Ver proyectos', en: 'View projects' },
    secondaryCta: { es: 'WhatsApp directo', en: 'Direct WhatsApp' },
    inspectProject: { es: 'Ver ficha técnica', en: 'View monograph' },
  },
  intro: {
    kicker: { es: '01. Introducción personal', en: '01. Personal introduction' },
    heading: { es: 'Filosofía, materia y contexto regiomontano.', en: 'Philosophy, material honesty, and northern context.' },
    p1: {
      es: 'En ESTUDIO • VII.I., estudio de arquitectura radicado en Monterrey, Nuevo León, proyectamos arquitectura que equilibra sobriedad atemporal con el rigor térmico y constructivo que exige el noreste mexicano.',
      en: 'At ESTUDIO • VII.I., an architectural practice based in Monterrey, Nuevo León, we design architecture that balances timeless spatial restraint with the thermal and tectonic rigor demanded by northern Mexico.',
    },
    p2: {
      es: 'Trabajamos con la nobleza de los materiales locales —concreto aparente enduelado, acero estructural y piedra caliza de la región— utilizándolos sin artificios para esculpir atmósferas serenas donde la luz natural y la sombra construyen el espacio.',
      en: 'We work with the quiet permanence of regional materials—board-formed exposed concrete, structural steel, and local limestone—crafting serene atmospheres where natural daylight and deep shadow define every threshold.',
    },
    disciplinesHeading: { es: 'Áreas de práctica', en: 'Practice disciplines' },
  },
  projects: {
    kicker: { es: '02. Proyectos seleccionados', en: '02. Selected projects' },
    heading: { es: 'Portafolio principal', en: 'Featured portfolio' },
    subtitle: {
      es: 'Casos de estudio seleccionados. Selecciona cualquier obra para abrir su ficha arquitectónica completa.',
      en: 'Selected built and active case studies. Select any project to open its complete architectural monograph.',
    },
    viewStudy: { es: 'Explorar caso de estudio', en: 'Open case study' },
  },
  works: {
    kicker: { es: '03. Archivo completo', en: '03. Complete archive' },
    heading: { es: 'Índice de obras y proyectos', en: 'Works & technical index' },
    subtitle: {
      es: 'Registro cronológico de obra construida, obra en proceso y proyectos ejecutivos en Nuevo León y la República Mexicana.',
      en: 'Chronological index of built works, active construction, and executive projects across Nuevo León and Mexico.',
    },
    filters: {
      all: { es: 'Todas', en: 'All works' },
      residential: { es: 'Residencial', en: 'Residential' },
      commercial: { es: 'Comercial y Cultural', en: 'Commercial & Cultural' },
      mixed: { es: 'Usos Mixtos', en: 'Mixed-Use' },
      industrial: { es: 'Industrial', en: 'Industrial' },
    },
    columns: {
      work: { es: 'Obra', en: 'Work' },
      location: { es: 'Ubicación', en: 'Location' },
      typology: { es: 'Tipología', en: 'Typology' },
      area: { es: 'Superficie', en: 'Area' },
      status: { es: 'Estatus', en: 'Status' },
      year: { es: 'Año', en: 'Year' },
    },
    emptyState: {
      es: 'No se encontraron obras en esta categoría.',
      en: 'No works found in this category.',
    },
    openMonograph: { es: 'Ver ficha completa', en: 'Open monograph' },
    consultSimilar: { es: 'Cotizar proyecto similar por WhatsApp', en: 'Inquire about similar scope via WhatsApp' },
  },
  contact: {
    kicker: { es: '04. Contacto y cotizaciones', en: '04. Contact & commissions' },
    heading: { es: 'Iniciemos un nuevo proyecto.', en: 'Let’s begin a new project.' },
    subtitle: {
      es: 'Disponible para proyectos arquitectónicos, proyectos ejecutivos, interiorismo y dirección de obra en el Área Metropolitana de Monterrey y toda la República Mexicana.',
      en: 'Available for architectural design, executive documentation, interiors, and construction management across the Monterrey Metropolitan Area and throughout Mexico.',
    },
    locationLabel: { es: 'Ubicación del estudio', en: 'Studio location' },
    emailLabel: { es: 'Correo electrónico', en: 'Email' },
    whatsappLabel: { es: 'WhatsApp directo', en: 'Direct WhatsApp' },
    hoursLabel: { es: 'Horario de atención', en: 'Studio hours' },
    startChat: { es: 'Abrir chat en WhatsApp', en: 'Open WhatsApp chat' },
    formHeader: { es: 'Cotización rápida vía WhatsApp', en: 'Direct quote via WhatsApp' },
    formSubheader: {
      es: 'Completa los datos de tu terreno o proyecto para estructurar tu mensaje automáticamente y enviarlo por WhatsApp.',
      en: 'Enter your site or project details below to structure your inquiry automatically and send it via WhatsApp.',
    },
    nameLabel: { es: 'Nombre completo', en: 'Full name' },
    namePlaceholder: { es: 'Ej. Alejandro Treviño', en: 'e.g. Alejandro Treviño' },
    siteLabel: { es: 'Ubicación del proyecto', en: 'Project location' },
    sitePlaceholder: { es: 'San Pedro, Santiago, Monterrey...', en: 'San Pedro, Santiago, Monterrey...' },
    typeLabel: { es: 'Tipología', en: 'Project typology' },
    areaLabel: { es: 'Superficie estimada (m²)', en: 'Estimated area (m²)' },
    areaPlaceholder: { es: 'Ej. 450 m²', en: 'e.g. 450 m²' },
    detailsLabel: { es: 'Detalles del proyecto, alcance y fechas', en: 'Project scope, vision & target timeline' },
    detailsPlaceholder: {
      es: 'Cuéntanos sobre tu terreno, programa arquitectónico o etapa actual...',
      en: 'Tell us about your site, architectural program, or current project phase...',
    },
    prepareCta: { es: 'Preparar mensaje de WhatsApp', en: 'Prepare WhatsApp inquiry' },
    sendDirectCta: { es: 'Enviar ahora en WhatsApp', en: 'Open in WhatsApp now' },
    copyMessage: { es: 'Copiar texto', en: 'Copy text' },
    copied: { es: 'Copiado', en: 'Copied' },
    previewTitle: { es: 'Vista previa del mensaje listo para enviar', en: 'Ready-to-send message preview' },
    editForm: { es: 'Editar datos', en: 'Edit details' },
    typologyOptions: [
      { value: 'residential', es: 'Residencial / Casa Habitación', en: 'Residential / Private Home' },
      { value: 'commercial', es: 'Comercial / Cultural', en: 'Commercial / Cultural' },
      { value: 'interiors', es: 'Interiorismo Corporativo o Residencial', en: 'Corporate or Residential Interiors' },
      { value: 'executive', es: 'Proyecto Ejecutivo y Supervisión', en: 'Executive Drawings & Supervision' },
      { value: 'mixed', es: 'Usos Mixtos / Desarrollo', en: 'Mixed-Use / Development' },
    ],
  },
  modal: {
    close: { es: 'Cerrar', en: 'Close' },
    location: { es: 'Ubicación', en: 'Location' },
    year: { es: 'Año', en: 'Year' },
    surface: { es: 'Superficie', en: 'Floor area' },
    status: { es: 'Estatus', en: 'Status' },
    climateTitle: { es: 'Estrategia climática', en: 'Climate response' },
    materialsTitle: { es: 'Materialidad', en: 'Material palette' },
    structureTitle: { es: 'Sistema estructural', en: 'Structural system' },
    areasTitle: { es: 'Áreas que conforman el proyecto', en: 'Project areas & spaces' },
    areasSubtitle: {
      es: 'Selecciona cualquier espacio para inspeccionar su render en alta resolución.',
      en: 'Select any space to inspect its high-resolution render.',
    },
    inquireProject: { es: 'Cotizar un proyecto similar por WhatsApp', en: 'Inquire about a similar project via WhatsApp' },
  },
  floatingWhatsapp: {
    label: { es: 'Cotizar por WhatsApp', en: 'WhatsApp inquiry' },
  },
  footer: {
    rights: {
      es: 'Todos los derechos reservados · Monterrey, Nuevo León, México.',
      en: 'All rights reserved · Monterrey, Nuevo León, Mexico.',
    },
  },
} as const;
