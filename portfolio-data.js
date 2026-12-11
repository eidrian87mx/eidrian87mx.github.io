/**
 * portfolio-data.js — Base de datos pública bilingüe (ES/EN)
 * Portafolio vivo de Adrián Álvarez Escamilla
 *
 * Cómo actualizar:
 * - projects: agrega un objeto con title {es,en}, period, cat (ai|learning|build|community|strategy),
 *             status (done|progress|proposal|review), org, desc {es,en}, tech [], link.
 * - events:   agrega un objeto con date (YYYY-MM), period {es,en}, title {es,en}, place, role {es,en}.
 * - creds:    agrega un objeto con year, title, org, status (credential|role|confirmed|course|review).
 * - articles: agrega un objeto con title {es,en}, cat {es,en}, url, lang ('es'|'en').
 * - locations: agrega/edita puntos del mapa (id, lat, lon, name {es,en}, type, period, title, desc).
 */
window.PORTFOLIO = {
  "projects": [
    {
      "title": {
        "es": "Innovator LATAM26 · Adaptación de recursos",
        "en": "Innovator LATAM26 · Adapting learning resources"
      },
      "period": "2026",
      "cat": "ai",
      "status": "progress",
      "org": "Google for Education",
      "desc": {
        "es": "Proyecto de innovación centrado en reducir la fricción al adaptar recursos docentes. Investigación, Design Thinking, Gems de apoyo y prototipado conceptual; no se presenta como producto lanzado.",
        "en": "An innovation project focused on reducing friction when adapting teaching resources. Research, Design Thinking, research Gems and conceptual prototyping; not a launched product."
      },
      "tech": [
        "Gemini",
        "Design Thinking",
        "Forms",
        "Firebase"
      ],
      "link": "https://www.linkedin.com/posts/mradrian_latam26-googleedu-googleinnovator-activity-7481540257427902465-m33t"
    },
    {
      "title": {
        "es": "Estudiantes Embajadores de Google México",
        "en": "Google Student Ambassadors Mexico"
      },
      "period": "2026",
      "cat": "community",
      "status": "done",
      "org": "Amplifica / programa Google",
      "desc": {
        "es": "Team Leader y facilitador de sesiones de Gemini, mentoría universitaria, elaboración de recursos y encuentros presenciales en Puebla y Toluca, México.",
        "en": "Team leadership, Gemini session facilitation, university mentoring, resource design and in-person meetups in Puebla and Toluca, Mexico."
      },
      "tech": [
        "Gemini",
        "NotebookLM",
        "Google Workspace"
      ],
      "link": "https://www.linkedin.com/posts/mradrian_estudiantesembajadoresgoogle-estudiantesembajadoresgoogle2026-activity-7495135814637613057-48it"
    },
    {
      "title": {
        "es": "Gemini Week LATAM",
        "en": "Gemini Week LATAM"
      },
      "period": "2026",
      "cat": "community",
      "status": "done",
      "org": "Amplifica / programa Google",
      "desc": {
        "es": "Facilitación y diseño de recursos sobre evaluación interactiva, gamificación y asistentes de IA para educación básica y superior.",
        "en": "Facilitation and resource design for interactive assessment, gamification and AI assistants in K–12 and higher education."
      },
      "tech": [
        "Gemini Canvas",
        "Gems",
        "Skills"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Diseño de experiencias beta / beta Youth",
        "en": "beta / beta Youth learning experiences"
      },
      "period": "2026",
      "cat": "learning",
      "status": "progress",
      "org": "IQU Technologies / Activa",
      "desc": {
        "es": "Diseño instruccional de unidades de inglés alineadas al MCER; recursos multimodales, evaluaciones, juegos, guías docentes y control de calidad.",
        "en": "CEFR-aligned English learning units, multimedia resources, assessments, games, teacher guides and quality assurance."
      },
      "tech": [
        "HTML",
        "CSS",
        "JavaScript",
        "Gemini",
        "Google AI Studio"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Automatización de retroalimentación docente",
        "en": "Teacher feedback automation"
      },
      "period": "2026",
      "cat": "build",
      "status": "done",
      "org": "GEG Puebla",
      "desc": {
        "es": "Diseño de flujos de trabajo con hojas de cálculo, Apps Script e IA para agilizar tareas de evaluación y retroalimentación.",
        "en": "Spreadsheet, Apps Script and AI workflows to streamline assessment and feedback tasks."
      },
      "tech": [
        "Apps Script",
        "Google Sheets",
        "Gemini"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Ignatia Student y Gems pedagógicas",
        "en": "Ignatia Student and learning Gems"
      },
      "period": "2024–2026",
      "cat": "ai",
      "status": "done",
      "org": "Instituto Oriente / GEG Puebla",
      "desc": {
        "es": "Diseño de tutores socráticos y asistentes curriculares que orientan al estudiante sin sustituir su pensamiento ni autoría.",
        "en": "Design of Socratic tutors and curriculum assistants that guide learners without replacing their thinking or authorship."
      },
      "tech": [
        "Gemini Gems",
        "Responsible AI"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Calibración iterativa de prompts",
        "en": "Iterative prompt calibration"
      },
      "period": "2026",
      "cat": "ai",
      "status": "done",
      "org": "Instituto Oriente",
      "desc": {
        "es": "Metodología de cuatro pasos: Observé, Esperaba, Modifica y Conserva. Guías y mentoría para revisar y mejorar prototipos estudiantiles.",
        "en": "Four-step framework: I observed, I expected, Modify and Preserve. Guides and mentoring for refining student prototypes."
      },
      "tech": [
        "Gemini Canvas",
        "HTML",
        "JavaScript"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Sin Código, Con Propósito",
        "en": "No code, with purpose"
      },
      "period": "2025–2026",
      "cat": "learning",
      "status": "done",
      "org": "Instituto Oriente / GEG Hispanoamérica",
      "desc": {
        "es": "Diseño de proyecto interdisciplinario de emprendimiento sostenible y manual técnico para acompañar el desarrollo estudiantil de aplicaciones.",
        "en": "Interdisciplinary sustainable entrepreneurship project and technical guide supporting student-built apps."
      },
      "tech": [
        "AppSheet",
        "Sheets",
        "Design Thinking"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Estrategia de transformación digital",
        "en": "Digital transformation strategy"
      },
      "period": "2025–2026",
      "cat": "strategy",
      "status": "proposal",
      "org": "Instituto Oriente",
      "desc": {
        "es": "Propuesta de gobernanza tecnológica, currículo vertical, makerspace y hoja de ruta de transición de Microsoft 365 a Google Workspace. No implica migración ejecutada ni nombramiento directivo.",
        "en": "Technology governance, vertical curriculum, makerspace and Microsoft 365 to Workspace roadmap proposal. Does not imply an executed migration or executive appointment."
      },
      "tech": [
        "Google Workspace",
        "Microsoft 365",
        "STEAM"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Taller Gemini y entorno de práctica",
        "en": "Gemini workshop and practice environment"
      },
      "period": "2026",
      "cat": "community",
      "status": "done",
      "org": "Instituto Oriente",
      "desc": {
        "es": "Capacitación docente y preparación de un entorno de práctica para explorar Gemini, Gems y NotebookLM.",
        "en": "Teacher training and preparation of a practice environment for Gemini, Gems and NotebookLM."
      },
      "tech": [
        "Workspace Admin",
        "Gemini",
        "NotebookLM"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Autores con IA",
        "en": "Authors with AI"
      },
      "period": "2024–2026",
      "cat": "learning",
      "status": "done",
      "org": "Colegio Americano de Puebla",
      "desc": {
        "es": "Experiencia literaria donde la IA apoya la ilustración y revisión, mientras las estudiantes conservan su voz narrativa y su autoría.",
        "en": "A literary experience where AI supports illustration and revision while learners retain their narrative voice and authorship."
      },
      "tech": [
        "Gemini",
        "Docs",
        "Classroom"
      ],
      "link": "https://www.linkedin.com/pulse/la-magia-de-ia-generativa-cuando-los-personajes-las-adri%C3%A1n-b2lfe"
    },
    {
      "title": {
        "es": "Microaplicaciones educativas",
        "en": "Educational micro-apps"
      },
      "period": "2026",
      "cat": "build",
      "status": "done",
      "org": "Colegio Americano de Puebla",
      "desc": {
        "es": "Diseño de diagnósticos, juegos de memoria, simulaciones, actividades de vocabulario y herramientas de participación para primaria.",
        "en": "Design of assessments, memory games, simulations, vocabulary activities and participation tools for primary school."
      },
      "tech": [
        "HTML",
        "CSS",
        "JavaScript",
        "Google Sites"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Currículo IB y STEAM",
        "en": "IB and STEAM curriculum"
      },
      "period": "2014–2026",
      "cat": "learning",
      "status": "done",
      "org": "Colegio Americano de Puebla",
      "desc": {
        "es": "Diseño de unidades de indagación, retos de energía y electricidad, prototipado y actividades de diseño centradas en las personas.",
        "en": "Inquiry units, energy and electricity challenges, prototyping and human-centered design activities."
      },
      "tech": [
        "IB PYP",
        "Tinkercad",
        "Arduino",
        "3D printing"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Objetos SCORM para nivel doctoral",
        "en": "SCORM learning objects for doctoral education"
      },
      "period": "2026",
      "cat": "build",
      "status": "done",
      "org": "UPAEP",
      "desc": {
        "es": "Colaboración profesional en diseño de objetos de aprendizaje para un programa doctoral, incluyendo recursos interactivos compatibles con Canvas. No corresponde a estudios de doctorado.",
        "en": "Professional collaboration designing learning objects for a doctoral program, including Canvas-compatible interactive resources. This was not doctoral study."
      },
      "tech": [
        "SCORM 1.2",
        "Canvas LMS",
        "HTML",
        "JavaScript"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Diseño curricular y docencia de posgrado",
        "en": "Graduate curriculum and teaching"
      },
      "period": "2026",
      "cat": "learning",
      "status": "done",
      "org": "UPAEP",
      "desc": {
        "es": "Docencia, acompañamiento y diseño curricular de asignaturas de maestría; antologías, cursos Master de Canvas, evaluación formativa y recursos de IA.",
        "en": "Graduate teaching, mentoring and curriculum design; anthologies, Canvas master courses, formative assessment and AI learning resources."
      },
      "tech": [
        "Canvas LMS",
        "HyFlex",
        "TPACK",
        "SAMR",
        "DUA"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Liderazgo de GEG Puebla",
        "en": "GEG Puebla community leadership"
      },
      "period": "2024–2026",
      "cat": "community",
      "status": "progress",
      "org": "GEG Puebla",
      "desc": {
        "es": "Liderazgo compartido, formación entre pares, podcast, guías de preparación y encuentros de educadores.",
        "en": "Shared community leadership, peer learning, podcast, study guides and educator events."
      },
      "tech": [
        "Google Workspace",
        "Gemini",
        "Community"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Bootcamp internacional GCE Nivel 1",
        "en": "International GCE Level 1 bootcamp"
      },
      "period": "2026",
      "cat": "community",
      "status": "done",
      "org": "GEG Ontario, Canadá",
      "desc": {
        "es": "Colaboración virtual como formador invitado en una sesión sobre Google Sites.",
        "en": "Virtual collaboration as a guest trainer for a Google Sites session."
      },
      "tech": [
        "Google Sites",
        "Google for Education"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Tri-Association · De Consumidor a Creador",
        "en": "Tri-Association · From consumer to creator"
      },
      "period": "2026",
      "cat": "community",
      "status": "done",
      "org": "Colegio Americano de Puebla / Tri-Association",
      "desc": {
        "es": "Taller sobre diseño de recursos interactivos mediante IA, precedido por un pilotaje interno. Sede anunciada: Santo Domingo, República Dominicana.",
        "en": "Workshop on designing interactive resources with AI, preceded by an internal pilot. Announced venue: Santo Domingo, Dominican Republic."
      },
      "tech": [
        "Gemini Canvas",
        "HTML",
        "Google Sites"
      ],
      "link": "https://www.linkedin.com/posts/mradrian_educaci%C3%B3n-iaeneducaci%C3%B3n-edtech-activity-7449844111857188864-pOk0"
    },
    {
      "title": {
        "es": "Formación docente universitaria UVP",
        "en": "University teacher development at UVP"
      },
      "period": "2024",
      "cat": "community",
      "status": "done",
      "org": "Universidad del Valle de Puebla",
      "desc": {
        "es": "Talleres sobre IA generativa y herramientas de Google Workspace dirigidos a docentes y equipos académicos.",
        "en": "Generative AI and Workspace workshops for faculty and academic teams."
      },
      "tech": [
        "Google Workspace",
        "Generative AI"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Investigación aplicada EdTech",
        "en": "Applied EdTech research"
      },
      "period": "2025–2026",
      "cat": "strategy",
      "status": "done",
      "org": "Producción académica",
      "desc": {
        "es": "Investigación documental sobre innovación educativa, credenciales digitales, ética de IA, competencias y pensamiento computacional. No se presenta como investigación arbitrada.",
        "en": "Documentary research on educational innovation, digital credentials, AI ethics, competencies and computational thinking. Not claimed as peer-reviewed research."
      },
      "tech": [
        "Open Badges",
        "DigComp",
        "W3C",
        "IA"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Micrositios educativos con IA",
        "en": "AI-powered educational microsites"
      },
      "period": "2026",
      "cat": "learning",
      "status": "review",
      "org": "Formación digital",
      "desc": {
        "es": "Diseño de formación para crear recursos web interactivos con IA. La publicación en Udemy requiere confirmación.",
        "en": "Training design for creating interactive AI-assisted web resources. Udemy publication requires confirmation."
      },
      "tech": [
        "Gemini",
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "link": ""
    },
    {
      "title": {
        "es": "Comunicación y divulgación educativa",
        "en": "Educational communication and outreach"
      },
      "period": "2024–2026",
      "cat": "community",
      "status": "done",
      "org": "GEG Puebla / formación",
      "desc": {
        "es": "Guías, podcast, presentaciones y materiales de divulgación sobre ciudadanía digital, productividad, IA y facilitación.",
        "en": "Guides, podcast, presentations and outreach resources on digital citizenship, productivity, AI and facilitation."
      },
      "tech": [
        "Podcast",
        "Google Vids",
        "AI literacy"
      ],
      "link": ""
    }
  ],
  "roles": [
    {
      "period": "2026",
      "org": "Amplifica",
      "role": {
        "es": "Team Leader y facilitador",
        "en": "Team Leader & Facilitator"
      },
      "desc": {
        "es": "Programas de adopción de IA, mentoría universitaria y recursos de formación en México y LATAM.",
        "en": "AI adoption programs, university mentoring and training resources in Mexico and LATAM."
      }
    },
    {
      "period": "Mar 2026–2026",
      "org": "IQU Technologies / Activa",
      "role": {
        "es": "Diseñador instruccional · beta / beta Youth",
        "en": "Instructional Designer · beta / beta Youth"
      },
      "desc": {
        "es": "Diseño de unidades, recursos digitales y experiencias interactivas para aprendizaje de inglés.",
        "en": "Design of learning units, digital resources and interactive English learning experiences."
      }
    },
    {
      "period": "2026",
      "org": "UPAEP",
      "role": {
        "es": "Docente de posgrado y colaborador de diseño instruccional",
        "en": "Graduate Lecturer & Instructional Design Contributor"
      },
      "desc": {
        "es": "MIE204, MIE210 y MTEM001; diseño de recursos SCORM para nivel doctoral como colaboración profesional independiente.",
        "en": "MIE204, MIE210 and MTEM001; doctoral-level SCORM resources as an independent professional collaboration."
      }
    },
    {
      "period": "2018–2026",
      "org": "Instituto Oriente de Puebla",
      "role": {
        "es": "Docente de Informática · Bachillerato",
        "en": "Computer Science Teacher · High School"
      },
      "desc": {
        "es": "Programación, desarrollo web, análisis de datos, proyectos interdisciplinarios y ética de IA.",
        "en": "Programming, web development, data analysis, interdisciplinary projects and AI ethics."
      }
    },
    {
      "period": "2014–2026",
      "org": "Colegio Americano de Puebla",
      "role": {
        "es": "Docencia de Informática, STEAM y coaching tecnológico",
        "en": "Computer Science, STEAM & Technology Coaching"
      },
      "desc": {
        "es": "Trayectoria en innovación y STEAM (2014–2025), informática (desde 2020) y coaching tecnológico (desde 2025), según historial profesional.",
        "en": "Experience in innovation and STEAM (2014–2025), computing (since 2020) and technology coaching (since 2025), according to professional records."
      }
    },
    {
      "period": "2024–2026",
      "org": "GEG Puebla",
      "role": {
        "es": "Liderazgo comunitario",
        "en": "Community Leadership"
      },
      "desc": {
        "es": "Coordinación y facilitación de aprendizaje entre educadores, formación y divulgación.",
        "en": "Peer learning coordination, facilitation, training and outreach."
      }
    }
  ],
  "education": [
    {
      "period": "2019–2021",
      "org": "UPAEP",
      "title": {
        "es": "Maestría en Tecnología Educativa",
        "en": "Master’s in Educational Technology"
      },
      "detail": {
        "es": "Cédula profesional expedida en 2024.",
        "en": "Professional credential issued in 2024."
      }
    },
    {
      "period": "2012–2014",
      "org": "Universidad Tecnológica de Puebla",
      "title": {
        "es": "Ingeniería en Tecnologías de la Información y Comunicación",
        "en": "Engineering in Information and Communication Technologies"
      },
      "detail": {
        "es": "Titulación reportada en 2015.",
        "en": "Degree awarded in 2015, as reported."
      }
    },
    {
      "period": "2006–2008",
      "org": "Universidad Tecnológica de Puebla",
      "title": {
        "es": "TSU en TIC · Redes y Telecomunicaciones",
        "en": "Higher University Technician · ICT / Networks and Telecommunications"
      },
      "detail": {
        "es": "Formación técnica en redes y telecomunicaciones.",
        "en": "Technical training in networking and telecommunications."
      }
    }
  ],
  "creds": [
    {
      "year": "2026",
      "title": "Google Certified Innovator · LATAM26",
      "org": "Google for Education",
      "status": "credential"
    },
    {
      "year": "2024",
      "title": "Google for Education Certified Trainer",
      "org": "Google for Education",
      "status": "credential"
    },
    {
      "year": "2025",
      "title": "GEG Leader · Puebla",
      "org": "Google Educator Groups",
      "status": "role"
    },
    {
      "year": "2025–2026",
      "title": "Gemini Certified Educator",
      "org": "Google for Education",
      "status": "review"
    },
    {
      "year": "2026",
      "title": "Gemini Certified Faculty",
      "org": "Google for Education",
      "status": "review"
    },
    {
      "year": "2022",
      "title": "Google Certified Educator · Level 2",
      "org": "Google for Education",
      "status": "credential"
    },
    {
      "year": "2020",
      "title": "Google Certified Educator · Level 1",
      "org": "Google for Education",
      "status": "credential"
    },
    {
      "year": "",
      "title": "Aptis B2 · English",
      "org": "British Council",
      "status": "confirmed"
    },
    {
      "year": "2018",
      "title": "Apple Teacher",
      "org": "Apple",
      "status": "credential"
    },
    {
      "year": "2018",
      "title": "Apple Teacher · Swift Playgrounds",
      "org": "Apple",
      "status": "credential"
    },
    {
      "year": "2019",
      "title": "Instructor Oficial Symbaloo PRO",
      "org": "Symbaloo",
      "status": "credential"
    },
    {
      "year": "2024",
      "title": "Educación a distancia para docentes",
      "org": "Google",
      "status": "course"
    },
    {
      "year": "",
      "title": "Competencias Digitales para Profesionales",
      "org": "BEDU",
      "status": "review"
    },
    {
      "year": "",
      "title": "Inteligencia Artificial",
      "org": "Santander Open Academy",
      "status": "review"
    }
  ],
  "events": [
    {
      "date": "2024-07",
      "period": {
        "es": "11–13 jul 2024",
        "en": "11–13 Jul 2024"
      },
      "title": {
        "es": "Formación docente UVP",
        "en": "UVP faculty training"
      },
      "place": "Puebla · México",
      "role": {
        "es": "Facilitador",
        "en": "Trainer"
      }
    },
    {
      "date": "2024-11",
      "period": {
        "es": "Nov 2024",
        "en": "Nov 2024"
      },
      "title": {
        "es": "Encuentro de líderes GEG y Trainers",
        "en": "GEG Leaders and Trainers meeting"
      },
      "place": "México",
      "role": {
        "es": "Ponente (según reporte)",
        "en": "Speaker (reported)"
      }
    },
    {
      "date": "2025-09",
      "period": {
        "es": "Sep 2025",
        "en": "Sep 2025"
      },
      "title": {
        "es": "GEG Week Hispanoamérica · Superpoderes docentes con Gemini",
        "en": "GEG Week Hispanoamérica · Teacher superpowers with Gemini"
      },
      "place": "Puebla · México",
      "role": {
        "es": "Tallerista",
        "en": "Trainer"
      }
    },
    {
      "date": "2025-11",
      "period": {
        "es": "Nov 2025",
        "en": "Nov 2025"
      },
      "title": {
        "es": "Champions Energizer México",
        "en": "Champions Energizer Mexico"
      },
      "place": "CDMX · México",
      "role": {
        "es": "Participante / intercambio de experiencias",
        "en": "Participant / experience sharing"
      }
    },
    {
      "date": "2026-01",
      "period": {
        "es": "13 ene 2026",
        "en": "13 Jan 2026"
      },
      "title": {
        "es": "Taller Gemini, Gems y NotebookLM",
        "en": "Gemini, Gems & NotebookLM workshop"
      },
      "place": "Puebla · México",
      "role": {
        "es": "Instructor",
        "en": "Trainer"
      }
    },
    {
      "date": "2026-02",
      "period": {
        "es": "3 feb 2026",
        "en": "3 Feb 2026"
      },
      "title": {
        "es": "De TSU a Ingeniero en Sistemas",
        "en": "From technician to systems engineer"
      },
      "place": "México",
      "role": {
        "es": "Conferencia vocacional reportada",
        "en": "Career talk (reported)"
      }
    },
    {
      "date": "2026-02",
      "period": {
        "es": "5 feb 2026",
        "en": "5 Feb 2026"
      },
      "title": {
        "es": "Bootcamp GCE L1 · Google Sites",
        "en": "GCE L1 bootcamp · Google Sites"
      },
      "place": "GEG Ontario · virtual",
      "role": {
        "es": "Formador invitado",
        "en": "Guest trainer"
      }
    },
    {
      "date": "2026-02",
      "period": {
        "es": "5 feb 2026",
        "en": "5 Feb 2026"
      },
      "title": {
        "es": "Classroom + Gemini & Gems",
        "en": "Classroom + Gemini & Gems"
      },
      "place": "México",
      "role": {
        "es": "Facilitador",
        "en": "Facilitator"
      }
    },
    {
      "date": "2026-02",
      "period": {
        "es": "6 feb 2026",
        "en": "6 Feb 2026"
      },
      "title": {
        "es": "Ciudadanía Digital Consciente",
        "en": "Conscious digital citizenship"
      },
      "place": "México",
      "role": {
        "es": "Charla reportada",
        "en": "Talk (reported)"
      }
    },
    {
      "date": "2026-02",
      "period": {
        "es": "Feb 2026",
        "en": "Feb 2026"
      },
      "title": {
        "es": "Herramientas digitales y productividad",
        "en": "Digital tools & productivity"
      },
      "place": "México",
      "role": {
        "es": "Ponencia reportada",
        "en": "Talk (reported)"
      }
    },
    {
      "date": "2026-07",
      "period": {
        "es": "23–25 jul 2026",
        "en": "23–25 Jul 2026"
      },
      "title": {
        "es": "Google Certified Innovator Academy · LATAM26",
        "en": "Google Certified Innovator Academy · LATAM26"
      },
      "place": "São Paulo · Brasil",
      "role": {
        "es": "Innovator seleccionado",
        "en": "Selected Innovator"
      }
    },
    {
      "date": "2026-08",
      "period": {
        "es": "Ago 2026",
        "en": "Aug 2026"
      },
      "title": {
        "es": "Embajadores · Bienvenida y Study Notebooks",
        "en": "Ambassadors · Welcome and Study Notebooks"
      },
      "place": "México · virtual",
      "role": {
        "es": "Team Leader / facilitador",
        "en": "Team Leader / facilitator"
      }
    },
    {
      "date": "2026-09",
      "period": {
        "es": "Sep 2026",
        "en": "Sep 2026"
      },
      "title": {
        "es": "Embajadores · Gemini Canvas",
        "en": "Ambassadors · Gemini Canvas"
      },
      "place": "México · virtual",
      "role": {
        "es": "Facilitador y moderador",
        "en": "Facilitator and moderator"
      }
    },
    {
      "date": "2026-09",
      "period": {
        "es": "Sep 2026",
        "en": "Sep 2026"
      },
      "title": {
        "es": "De Consumidor a Creador · taller piloto",
        "en": "From consumer to creator · pilot workshop"
      },
      "place": "Puebla · México",
      "role": {
        "es": "Diseñador y facilitador",
        "en": "Designer and facilitator"
      }
    },
    {
      "date": "2026-10",
      "period": {
        "es": "Oct 2026",
        "en": "Oct 2026"
      },
      "title": {
        "es": "Tri-Association · De Consumidor a Creador",
        "en": "Tri-Association · From consumer to creator"
      },
      "place": "Santo Domingo · sede anunciada",
      "role": {
        "es": "Ponencia seleccionada; impartición reportada",
        "en": "Selected talk; delivery reported"
      }
    },
    {
      "date": "2026-10",
      "period": {
        "es": "12–16 oct 2026",
        "en": "12–16 Oct 2026"
      },
      "title": {
        "es": "Gemini Week LATAM · edición 1",
        "en": "Gemini Week LATAM · edition 1"
      },
      "place": "LATAM · virtual",
      "role": {
        "es": "Facilitador / recursos",
        "en": "Facilitator / resources"
      }
    },
    {
      "date": "2026-11",
      "period": {
        "es": "Nov 2026",
        "en": "Nov 2026"
      },
      "title": {
        "es": "Embajadores · Apps conectadas, acciones programadas y quizzes",
        "en": "Ambassadors · Connected apps, scheduled actions & quizzes"
      },
      "place": "México · virtual",
      "role": {
        "es": "Facilitador",
        "en": "Facilitator"
      }
    },
    {
      "date": "2026-11",
      "period": {
        "es": "23–27 nov 2026",
        "en": "23–27 Nov 2026"
      },
      "title": {
        "es": "Gemini Week LATAM · edición 2",
        "en": "Gemini Week LATAM · edition 2"
      },
      "place": "LATAM · virtual",
      "role": {
        "es": "Facilitación y diseño de recursos",
        "en": "Facilitation & resource design"
      }
    },
    {
      "date": "2026-11",
      "period": {
        "es": "26 nov 2026",
        "en": "26 Nov 2026"
      },
      "title": {
        "es": "Meetup de Estudiantes Embajadores · Toluca",
        "en": "Student Ambassadors Meetup · Toluca"
      },
      "place": "Toluca · México",
      "role": {
        "es": "Facilitador presencial",
        "en": "In-person facilitator"
      }
    },
    {
      "date": "2026",
      "period": {
        "es": "2026 · fecha por confirmar",
        "en": "2026 · date to confirm"
      },
      "title": {
        "es": "Meetup de Estudiantes Embajadores · Puebla",
        "en": "Student Ambassadors Meetup · Puebla"
      },
      "place": "Puebla · México",
      "role": {
        "es": "Participación presencial en el programa",
        "en": "In-person program participation"
      }
    },
    {
      "date": "2026-12",
      "period": {
        "es": "9 dic 2026",
        "en": "9 Dec 2026"
      },
      "title": {
        "es": "GEG Puebla · Vibe Coding con Sheets y Apps Script",
        "en": "GEG Puebla · Vibe Coding with Sheets & Apps Script"
      },
      "place": "Virtual",
      "role": {
        "es": "Tallerista",
        "en": "Trainer"
      }
    }
  ],
  "articles": [
    {
      "title": {
        "es": "Más allá de usar IA: diseñar experiencias de aprendizaje con propósito",
        "en": "Beyond using AI: designing purposeful learning experiences"
      },
      "cat": {
        "es": "Diseño instruccional",
        "en": "Instructional design"
      },
      "url": "https://www.linkedin.com/pulse/m%C3%A1s-all%C3%A1-de-usar-ia-dise%C3%B1ar-experiencias-aprendizaje-adri%C3%A1n-o6nbc",
      "lang": "es"
    },
    {
      "title": {
        "es": "Integración Pedagógica de la IA Generativa en Educación Superior",
        "en": "Pedagogical integration of generative AI in higher education"
      },
      "cat": {
        "es": "Educación superior",
        "en": "Higher education"
      },
      "url": "https://www.linkedin.com/pulse/integraci%C3%B3n-pedag%C3%B3gica-de-la-ia-generativa-en-%C3%A1lvarez-escamilla-y5phc",
      "lang": "es"
    },
    {
      "title": {
        "es": "La magia de la IA generativa: cuando los personajes de las alumnas cobran vida",
        "en": "The magic of generative AI: bringing learners’ characters to life"
      },
      "cat": {
        "es": "Creatividad e IA responsable",
        "en": "Creativity and responsible AI"
      },
      "url": "https://www.linkedin.com/pulse/la-magia-de-ia-generativa-cuando-los-personajes-las-adri%C3%A1n-b2lfe",
      "lang": "es"
    },
    {
      "title": {
        "es": "La Revolución de los Modelos de Lenguaje de Gran Escala y la IA Generativa",
        "en": "The revolution of large language models and generative AI"
      },
      "cat": {
        "es": "Inteligencia artificial",
        "en": "Artificial intelligence"
      },
      "url": "https://www.linkedin.com/pulse/la-revoluci%C3%B3n-de-los-modelos-lenguaje-gran-escala-y-adri%C3%A1n-aslve",
      "lang": "es"
    },
    {
      "title": {
        "es": "Introducción a la Inteligencia Artificial Generativa",
        "en": "Introduction to generative AI"
      },
      "cat": {
        "es": "Alfabetización digital",
        "en": "Digital literacy"
      },
      "url": "https://www.linkedin.com/pulse/introducci%C3%B3n-la-inteligencia-artificial-generativa-%C3%A1lvarez-escamilla-kzzie",
      "lang": "es"
    },
    {
      "title": {
        "es": "Descubriendo el Futuro: Tendencias en Tecnología Educativa",
        "en": "Exploring the future: educational technology trends"
      },
      "cat": {
        "es": "EdTech",
        "en": "EdTech"
      },
      "url": "https://www.linkedin.com/pulse/descubriendo-el-futuro-tendencias-en-tecnolog%C3%ADa-%C3%A1lvarez-escamilla-fnqme",
      "lang": "es"
    },
    {
      "title": {
        "es": "Innovaciones en Tecnología Educativa: Desarrollando Sesiones de Enseñanza con Chat GPT",
        "en": "Educational technology innovations: designing lessons with ChatGPT"
      },
      "cat": {
        "es": "Innovación docente",
        "en": "Teaching innovation"
      },
      "url": "https://www.linkedin.com/pulse/innovaciones-en-tecnolog%C3%ADa-educativa-desarrollando-de-adri%C3%A1n-heg2e",
      "lang": "es"
    }
  ],
  "journey": [
    {
      "period": "2006–2015",
      "title": {
        "es": "Formación técnica e ingeniería",
        "en": "Technical and engineering studies"
      },
      "org": "UTP"
    },
    {
      "period": "2014",
      "title": {
        "es": "Innovación y STEAM en primaria",
        "en": "Innovation and STEAM in primary education"
      },
      "org": "Colegio Americano de Puebla"
    },
    {
      "period": "2018",
      "title": {
        "es": "Docencia de bachillerato y Apple Teacher",
        "en": "High school teaching and Apple Teacher"
      },
      "org": "Instituto Oriente"
    },
    {
      "period": "2019–2021",
      "title": {
        "es": "Maestría en Tecnología Educativa",
        "en": "Master’s in Educational Technology"
      },
      "org": "UPAEP"
    },
    {
      "period": "2024",
      "title": {
        "es": "Google Certified Trainer y formación universitaria",
        "en": "Google Certified Trainer and university training"
      },
      "org": "Google for Education / UVP"
    },
    {
      "period": "2025",
      "title": {
        "es": "Liderazgo GEG y proyectos AppSheet",
        "en": "GEG leadership and AppSheet projects"
      },
      "org": "GEG Puebla"
    },
    {
      "period": "2026 · Ene–Feb",
      "title": {
        "es": "Capacitaciones Gemini, colaboración Ontario, ciudadanía digital",
        "en": "Gemini workshops, Ontario collaboration, digital citizenship"
      },
      "org": "México / Canadá"
    },
    {
      "period": "2026 · Mar–Abr",
      "title": {
        "es": "Inicio en beta; selección Innovator; cierre de curso de maestría impartido",
        "en": "beta collaboration; Innovator selection; graduate course wrap-up"
      },
      "org": "Activa / UPAEP / Google"
    },
    {
      "period": "2026 · May–Jun",
      "title": {
        "es": "Producción curricular y proyectos AppSheet",
        "en": "Curriculum production and AppSheet projects"
      },
      "org": "México"
    },
    {
      "period": "2026 · Jul",
      "title": {
        "es": "Academia Innovator LATAM26",
        "en": "Innovator Academy LATAM26"
      },
      "org": "São Paulo, Brasil"
    },
    {
      "period": "2026 · Ago–Sep",
      "title": {
        "es": "Embajadores, microapps, pilotaje de taller y calibración de prompts",
        "en": "Ambassadors, micro-apps, pilot workshop and prompt calibration"
      },
      "org": "México"
    },
    {
      "period": "2026 · Oct",
      "title": {
        "es": "Tri-Association, Gemini Week y colaboración SCORM",
        "en": "Tri-Association, Gemini Week and SCORM collaboration"
      },
      "org": "LATAM / UPAEP"
    },
    {
      "period": "2026 · Nov–Dic",
      "title": {
        "es": "Gemini Week, beta Youth, encuentros de Embajadores y Vibe Coding",
        "en": "Gemini Week, beta Youth, Ambassador meetups and Vibe Coding"
      },
      "org": "México / LATAM"
    },
    {
      "period": "2027",
      "title": {
        "es": "Invitación de continuidad docente para primavera (prevista)",
        "en": "Invitation to continue graduate teaching in spring (planned)"
      },
      "org": "UPAEP"
    }
  ],
  "skills": [
    {
      "title": {
        "es": "IA aplicada",
        "en": "Applied AI"
      },
      "tags": [
        "Gemini",
        "Gems",
        "Canvas",
        "NotebookLM",
        "ChatGPT",
        "Google AI Studio",
        "TTS",
        "Prompt engineering"
      ]
    },
    {
      "title": {
        "es": "Desarrollo y automatización",
        "en": "Development & automation"
      },
      "tags": [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Python",
        "Tkinter",
        "Apps Script",
        "AppSheet",
        "SQL/MySQL",
        "Excel/VBA"
      ]
    },
    {
      "title": {
        "es": "Diseño instruccional",
        "en": "Learning experience design"
      },
      "tags": [
        "IB PYP",
        "MCER/CEFR",
        "STEAM",
        "TPACK",
        "SAMR",
        "DUA/UDL",
        "ABP/PBL",
        "Design Thinking",
        "Backward Design"
      ]
    },
    {
      "title": {
        "es": "Entornos digitales",
        "en": "Digital learning environments"
      },
      "tags": [
        "Google Workspace",
        "Canvas LMS",
        "SCORM 1.2",
        "Blackboard",
        "HyFlex",
        "Google Sites"
      ]
    },
    {
      "title": {
        "es": "Diseño y multimedia",
        "en": "Design & multimedia"
      },
      "tags": [
        "Canva",
        "Google Vids",
        "Figma/FigJam",
        "Tinkercad",
        "Arduino",
        "3D printing",
        "Gamification"
      ]
    },
    {
      "title": {
        "es": "Investigación y liderazgo",
        "en": "Research & leadership"
      },
      "tags": [
        "Open Badges (investigación/research)",
        "DigComp",
        "UNESCO",
        "Mentoría/Mentoring",
        "Facilitación/Facilitation"
      ]
    }
  ],
  "locations": [
    {
      "id": "puebla",
      "lat": 19.0414,
      "lon": -98.2063,
      "name": {
        "es": "Puebla, México",
        "en": "Puebla, Mexico"
      },
      "type": "base",
      "period": {
        "es": "2014–2026",
        "en": "2014–2026"
      },
      "title": {
        "es": "Mi base profesional",
        "en": "My professional base"
      },
      "desc": {
        "es": "Colegio Americano de Puebla, Instituto Oriente, UPAEP, GEG Puebla y Meetup de Estudiantes Embajadores (2026; fecha exacta pendiente).",
        "en": "Colegio Americano de Puebla, Instituto Oriente, UPAEP, GEG Puebla and the Student Ambassadors Meetup (2026; exact date pending)."
      }
    },
    {
      "id": "toluca",
      "lat": 19.2826,
      "lon": -99.6557,
      "name": {
        "es": "Toluca, México",
        "en": "Toluca, Mexico"
      },
      "type": "physical",
      "period": {
        "es": "26 nov 2026",
        "en": "26 Nov 2026"
      },
      "title": {
        "es": "Meetup de Estudiantes Embajadores",
        "en": "Student Ambassadors Meetup"
      },
      "desc": {
        "es": "Facilitación presencial en el encuentro del programa de Embajadores de Google.",
        "en": "In-person facilitation at the Google Student Ambassadors program meetup."
      }
    },
    {
      "id": "cdmx",
      "lat": 19.4326,
      "lon": -99.1332,
      "name": {
        "es": "Ciudad de México",
        "en": "Mexico City"
      },
      "type": "physical",
      "period": {
        "es": "2025",
        "en": "2025"
      },
      "title": {
        "es": "Champions Energizer México",
        "en": "Champions Energizer Mexico"
      },
      "desc": {
        "es": "Participación e intercambio de experiencias educativas, según el inventario profesional.",
        "en": "Participation and exchange of educational experiences, as documented in the professional inventory."
      }
    },
    {
      "id": "saopaulo",
      "lat": -23.5505,
      "lon": -46.6333,
      "name": {
        "es": "São Paulo, Brasil",
        "en": "São Paulo, Brazil"
      },
      "type": "physical",
      "period": {
        "es": "23–25 jul 2026",
        "en": "23–25 Jul 2026"
      },
      "title": {
        "es": "Google Certified Innovator Academy · LATAM26",
        "en": "Google Certified Innovator Academy · LATAM26"
      },
      "desc": {
        "es": "Participación en la Academia Innovator y desarrollo de una iniciativa de adaptación de recursos educativos con IA.",
        "en": "Innovator Academy participation and development of an AI-enabled educational resource adaptation initiative."
      }
    },
    {
      "id": "santodomingo",
      "lat": 18.4861,
      "lon": -69.9312,
      "name": {
        "es": "Santo Domingo, República Dominicana",
        "en": "Santo Domingo, Dominican Republic"
      },
      "type": "reported",
      "period": {
        "es": "2026",
        "en": "2026"
      },
      "title": {
        "es": "Tri-Association · De Consumidor a Creador",
        "en": "Tri-Association · From consumer to creator"
      },
      "desc": {
        "es": "Selección de ponencia sobre diseño de recursos interactivos con IA; sede anunciada e impartición reportada.",
        "en": "Selected talk on AI-powered interactive resource design; announced venue and reported delivery."
      }
    },
    {
      "id": "ontario",
      "lat": 49.5,
      "lon": -84.5,
      "name": {
        "es": "Ontario, Canadá",
        "en": "Ontario, Canada"
      },
      "type": "virtual",
      "period": {
        "es": "5 feb 2026",
        "en": "5 Feb 2026"
      },
      "title": {
        "es": "GEG Ontario · Google Sites",
        "en": "GEG Ontario · Google Sites"
      },
      "desc": {
        "es": "Colaboración virtual en un bootcamp de certificación; el marcador representa la provincia, no un viaje ni una sede exacta.",
        "en": "Virtual collaboration in a certification bootcamp; the marker represents the province, not a trip or an exact venue."
      }
    }
  ]
};
