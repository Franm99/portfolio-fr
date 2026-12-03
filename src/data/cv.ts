// Contenido de "Sobre mí". Fuente de verdad: CV de Fran (ES y EN).
// Si cambia el CV, actualiza aquí.
import type { Lang } from '@/i18n/ui';

type Job = { role: string; company: string; period: string; place?: string; bullets: string[] };
type CV = {
  profile: string[];
  lookingFor: string[];
  experience: Job[];
  skills: { group: string; items: string }[];
  education: { title: string; school: string; period: string }[];
  publications: { title: string; venue: string; url?: string }[];
  languages: string;
  headings: Record<'profile' | 'lookingFor' | 'experience' | 'skills' | 'education' | 'publications' | 'languages', string>;
};

const publications = [
  {
    title: 'Virtual Event-Based Egocentric Human Action Recognition',
    venue: 'IbPRIA 2022',
    url: 'https://link.springer.com/chapter/10.1007/978-3-031-04881-4_32',
  },
  {
    title: 'An Underwater Simulation Server Oriented to Cooperative Robotic Interventions: The Educational Approach',
    venue: 'OCEANS 2021',
  },
];

export const cv: Record<Lang, CV> = {
  es: {
    headings: {
      profile: 'Perfil',
      lookingFor: 'Qué busco',
      experience: 'Experiencia',
      skills: 'Tecnologías',
      education: 'Formación',
      publications: 'Publicaciones',
      languages: 'Idiomas',
    },
    profile: [
      'Ingeniero de software especializado en backend, con 5 años de experiencia en Python: APIs, bases de datos, extracción de datos con IA, ingeniería de datos y automatización de pruebas.',
      'En una consultora de IT Asset Management monté desde cero el departamento de desarrollo junto a otra ingeniera: CI/CD, una API backend centrada en la seguridad y cuatro aplicaciones de escritorio. Desplegué y gestiono la mayor parte de la infraestructura del departamento en Azure.',
      'Fuera del trabajo he desarrollado y entregado herramientas para pequeños negocios. Disfruto trabajando directamente con personas sin perfil técnico y mostrándoles lo que el software puede hacer para facilitarles el día a día. Me importa el código limpio y testeado, y usar la IA donde de verdad aporta.',
    ],
    lookingFor: [
      'Puestos de backend, CI/CD y bases de datos.',
      'En remoto, o híbrido en Málaga.',
      'Equipos que saben cuándo aporta la IA y cuándo hace falta el factor humano.',
    ],
    experience: [
      {
        role: 'Backend Software Engineer',
        company: 'ITAM Solutions',
        period: 'Nov. 2024 – actualidad',
        place: 'Remoto desde España (sede: Eindhoven, Países Bajos)',
        bullets: [
          'Cofundé el departamento de desarrollo en un equipo de dos personas: guías de buenas prácticas de desarrollo, estructura de repositorios, entornos de desarrollo y CI/CD con GitHub Actions, todo montado desde cero.',
          'Diseñé, construí y desplegué una API central centrada en la seguridad, en FastAPI, con Docker en Azure Container Apps. Conecta servicios internos, da servicio a cuatro aplicaciones de escritorio y será la base del futuro SaaS de la empresa.',
          'Puse en marcha y gestiono la mayor parte de los recursos de Azure del departamento: la API, bases de datos MySQL, flujos automáticos de correo y servicios de extracción de datos de documentos.',
          'Puse en producción un pipeline de extracción de datos con IA para facturas y presupuestos (hasta 20 páginas y 150 productos), que redujo el tiempo de procesado de los consultores de unos 30 a 5 minutos por documento.',
          'Diseñé un ciclo de feedback MLOps en Azure con revisión human-in-the-loop, datasets versionados y selección de modelos mediante composed models.',
          'Ahora me centro en la normalización de publishers y productos de software para una base de datos de referencia de los consultores.',
          'Desarrollé todo el backend de una app de gestión de inventario de hardware para clientes: autenticación con credenciales asignadas por un administrador, control de acceso por roles, API CRUD, métricas, notificaciones por email, empaquetado firmado y tests.',
        ],
      },
      {
        role: 'Test Automation Engineer',
        company: 'NTT DATA (España) · YER para BDR Thermea Group (Países Bajos)',
        period: 'Nov. 2023 – nov. 2024 · Mar. 2022 – feb. 2023',
        bullets: [
          'Automaticé pruebas de aplicaciones web, APIs y escritorio con un framework en Python (Selenium, Behave) para Santander Automation Services, y contribuí a la mejora y desarrollo del propio framework.',
          'Fui el principal enlace en inglés entre el equipo español y nuestros compañeros de EE. UU. e India.',
          'Construí y documenté un entorno de QA basado en CI/CD (Azure DevOps, Jenkins) para dispositivos de climatización simulados en BDR Thermea.',
        ],
      },
      {
        role: 'Machine Learning Engineer y Research Technical Support',
        company: 'Fundació Fisabio · Universitat Jaume I',
        period: 'Sept. 2021 – abr. 2022 · Feb. 2021 – jul. 2021',
        bullets: [
          'Desarrollé un modelo de segmentación U-Net (Keras) que detecta glomérulos enfermos en biopsias renales con hasta un 95 % de acierto.',
          'Diseñé un modelo CNN-LSTM (PyTorch) para reconocimiento de acciones con cámaras de eventos, publicado en IbPRIA 2022.',
        ],
      },
    ],
    skills: [
      { group: 'Lenguajes', items: 'Python, SQL, TypeScript, JavaScript, PL/pgSQL; C++ (básico); Rust (en proceso)' },
      { group: 'Backend y datos', items: 'Diseño de APIs REST, autenticación y control de acceso por roles (JWT, OAuth2), FastAPI, Pydantic, pandas, limpieza y normalización de datos' },
      { group: 'Bases de datos', items: 'Diseño de esquemas relacionales, MySQL, SQLite, PostgreSQL, Supabase (RLS, funciones RPC, migraciones)' },
      { group: 'DevOps y cloud', items: 'Git, Linux, Bash, SSH, Microsoft Azure (Container Apps, Document Intelligence, Azure Database for MySQL), GitHub Actions, Azure DevOps, Docker, PyInstaller, Inno Setup, firma de código' },
      { group: 'IA y ML', items: 'Azure Document Intelligence, LayoutLM, Donut, PyTorch, Keras, OpenCV, ciclos de feedback MLOps, desarrollo asistido por agentes de IA' },
      { group: 'Frontend y escritorio', items: 'React, Tailwind CSS, Vite, Capacitor, PyQt5, Sanity CMS' },
      { group: 'Testing', items: 'pytest, unittest, Selenium, Behave, frameworks de automatización de pruebas' },
    ],
    education: [
      { title: 'Máster en Sistemas Inteligentes', school: 'Universitat Jaume I', period: '2020 – 2021' },
      { title: 'Grado en Ingeniería Electrónica, Robótica y Mecatrónica', school: 'Universidad de Málaga', period: '2016 – 2020' },
      { title: 'Experto en Big Data', school: 'EIP International Business School', period: '2023' },
    ],
    publications,
    languages: 'Español (nativo) · Inglés (nivel profesional)',
  },
  en: {
    headings: {
      profile: 'Profile',
      lookingFor: 'What I am looking for',
      experience: 'Experience',
      skills: 'Tech stack',
      education: 'Education',
      publications: 'Publications',
      languages: 'Languages',
    },
    profile: [
      'Backend-focused Software Engineer with 5 years of Python across APIs, databases, AI-powered data extraction, data engineering and test automation.',
      "At an IT Asset Management consultancy, I co-built the software development function from scratch in a team of two: CI/CD, a security-focused backend API and four desktop apps. I deployed and run most of the department's infrastructure on Azure.",
      'Outside work, I have built and shipped tools for small businesses. I enjoy working directly with non-technical people and showing them what software can do to make their day-to-day easier. I care about clean, tested code and about using AI where it actually helps.',
    ],
    lookingFor: [
      'Backend, CI/CD and database roles.',
      'Remote, or hybrid in Málaga (Spain).',
      'Teams that know when AI helps and when the human factor matters.',
    ],
    experience: [
      {
        role: 'Backend Software Engineer',
        company: 'ITAM Solutions',
        period: 'Nov 2024 – Present',
        place: 'Remote from Spain (HQ: Eindhoven, Netherlands)',
        bullets: [
          'Co-founded the software development department in a team of two: coding guidelines, repository structure, dev environments and CI/CD with GitHub Actions, all set up from scratch.',
          "Designed, built and deployed a security-focused central API in FastAPI, with Docker on Azure Container Apps. It connects internal services, serves four desktop applications and will back the company's upcoming SaaS.",
          "Set up and run most of the department's Azure resources: the API, MySQL databases, automated email workflows and document data extraction services.",
          "Shipped an AI data extraction pipeline for invoices and quotes (up to 20 pages and 150 products), cutting consultants' processing time from about 30 to 5 minutes per document.",
          'Designed an MLOps feedback loop on Azure with human-in-the-loop review, versioned datasets and model selection through composed models.',
          'Currently focused on normalizing software publishers and products into a reference database for our consultants.',
          'Built the full backend of a client-facing hardware inventory management app: authentication with admin-provisioned credentials, role-based access control, CRUD API, inventory metrics, automated email notifications, code-signed packaging and testing.',
        ],
      },
      {
        role: 'Test Automation Engineer',
        company: 'NTT DATA (Spain) · YER for BDR Thermea Group (Netherlands)',
        period: 'Nov 2023 – Nov 2024 · Mar 2022 – Feb 2023',
        bullets: [
          'Built automated tests for web, API and desktop applications with a Python framework (Selenium, Behave) for Santander Automation Services, and contributed to improving and extending the framework itself.',
          'Acted as the main English-language link between the Spanish team and our colleagues in the USA and India.',
          'Built and documented a CI/CD-based QA environment (Azure DevOps, Jenkins) for simulated indoor-climate devices at BDR Thermea.',
        ],
      },
      {
        role: 'Machine Learning Engineer & Research Technical Support',
        company: 'Fundació Fisabio · Universitat Jaume I',
        period: 'Sep 2021 – Apr 2022 · Feb 2021 – Jul 2021',
        bullets: [
          'Built a U-Net segmentation model (Keras) that detects diseased glomeruli in renal biopsy images with up to 95% accuracy.',
          'Designed a CNN-LSTM model (PyTorch) for event-camera human action recognition, published at IbPRIA 2022.',
        ],
      },
    ],
    skills: [
      { group: 'Languages', items: 'Python, SQL, TypeScript, JavaScript, PL/pgSQL; C++ (basic); Rust (learning)' },
      { group: 'Backend & data', items: 'REST API design, authentication and RBAC (JWT, OAuth2), FastAPI, Pydantic, pandas, data cleaning and normalization' },
      { group: 'Databases', items: 'Relational schema design, MySQL, SQLite, PostgreSQL, Supabase (RLS, RPC functions, migrations)' },
      { group: 'DevOps & cloud', items: 'Git, Linux, Bash, SSH, Microsoft Azure (Container Apps, Document Intelligence, Azure Database for MySQL), GitHub Actions, Azure DevOps, Docker, PyInstaller, Inno Setup, code signing' },
      { group: 'AI & ML', items: 'Azure Document Intelligence, LayoutLM, Donut, PyTorch, Keras, OpenCV, MLOps feedback loops, AI-assisted development with coding agents' },
      { group: 'Frontend & desktop', items: 'React, Tailwind CSS, Vite, Capacitor, PyQt5, Sanity CMS' },
      { group: 'Testing', items: 'pytest, unittest, Selenium, Behave, test automation frameworks' },
    ],
    education: [
      { title: 'M.Sc. in Intelligent Systems', school: 'Universitat Jaume I', period: '2020 – 2021' },
      { title: 'B.Eng. in Electronics, Robotics and Mechatronics Engineering', school: 'University of Málaga', period: '2016 – 2020' },
      { title: 'Expert in Big Data', school: 'EIP International Business School', period: '2023' },
    ],
    publications,
    languages: 'Spanish (native) · English (professional proficiency)',
  },
};
