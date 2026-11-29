-- =============================================================================
-- Centro de Aprendizaje de Ingeniería Mecánica
-- Esquema completo (12 tablas) + Políticas RLS de lectura pública + Datos Seed
-- Script idempotente: se puede ejecutar de forma segura en Supabase SQL Editor.
-- =============================================================================

-- 1. Categorías de procesos y recursos
CREATE TABLE IF NOT EXISTS public.resource_categories (
  id text PRIMARY KEY,
  name text NOT NULL,
  icon text NOT NULL
);

-- 2. Procesos industriales
CREATE TABLE IF NOT EXISTS public.processes (
  id integer PRIMARY KEY,
  category text NOT NULL REFERENCES public.resource_categories(id),
  name text NOT NULL,
  description text NOT NULL,
  applications text,
  parameters text,
  advantages text,
  disadvantages text,
  materials text,
  tools text,
  image text,
  simulator text
);

-- 3. Recursos multimedia
CREATE TABLE IF NOT EXISTS public.resources (
  id integer PRIMARY KEY,
  title text NOT NULL,
  description text NOT NULL,
  type text NOT NULL,
  category text NOT NULL,
  size text,
  pages integer,
  items integer,
  duration text,
  updated date NOT NULL DEFAULT CURRENT_DATE,
  download_url text,
  view_url text
);

-- 4. Herramientas interactivas vinculadas a procesos
CREATE TABLE IF NOT EXISTS public.tools (
  id integer PRIMARY KEY,
  title text NOT NULL,
  type text NOT NULL, -- 'simulator' | 'calculator'
  process_name text,
  url text NOT NULL,
  icon text,
  available boolean NOT NULL DEFAULT true
);

-- 5. Evaluaciones (Quizzes)
CREATE TABLE IF NOT EXISTS public.quizzes (
  id text PRIMARY KEY,
  title text NOT NULL,
  description text NOT NULL,
  process_id integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 6. Preguntas de evaluación
CREATE TABLE IF NOT EXISTS public.quiz_questions (
  id text PRIMARY KEY,
  quiz_id text NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  question_text text NOT NULL,
  options jsonb NOT NULL,
  correct_option integer NOT NULL,
  explanation text NOT NULL,
  level text NOT NULL, -- 'Básico' | 'Intermedio' | 'Avanzado'
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 7. Materiales de corte (VelocidadCorteCalculator)
CREATE TABLE IF NOT EXISTS public.cutting_materials (
  id text PRIMARY KEY,
  name text NOT NULL,
  key text UNIQUE NOT NULL,
  recommended_speed numeric NOT NULL,
  color text NOT NULL
);

-- 8. Materiales de ingeniería (compartida por Materiales, Engranajes, Forjado y Mecanizado)
CREATE TABLE IF NOT EXISTS public.materials (
  id text PRIMARY KEY,
  name text NOT NULL,
  key text UNIQUE NOT NULL,
  category text NOT NULL,
  density numeric NOT NULL,
  young_modulus numeric,
  yield_strength numeric,
  ultimate_strength numeric,
  elongation numeric,
  hardness numeric NOT NULL DEFAULT 100,
  machinability numeric NOT NULL DEFAULT 60,
  temp_min numeric NOT NULL DEFAULT 750,
  temp_max numeric NOT NULL DEFAULT 1150,
  resistance numeric NOT NULL DEFAULT 100,
  thermal_conductivity numeric,
  specific_heat numeric,
  melting_point numeric,
  cost numeric,
  applications text[] DEFAULT '{}',
  advantages text[] DEFAULT '{}',
  disadvantages text[] DEFAULT '{}'
);

-- 9. Procesos de forjado (ForjadoSimulator)
CREATE TABLE IF NOT EXISTS public.forging_processes (
  id integer PRIMARY KEY,
  name text NOT NULL,
  key text UNIQUE NOT NULL,
  efficiency numeric NOT NULL,
  uniformity numeric NOT NULL
);

-- 10. Materiales de herramienta de corte (MecanizadoSimulator)
CREATE TABLE IF NOT EXISTS public.machining_tools (
  id text PRIMARY KEY,
  name text NOT NULL,
  durability numeric NOT NULL,
  speed numeric NOT NULL
);

-- 11. Máquinas CNC (MecanizadoSimulator)
CREATE TABLE IF NOT EXISTS public.machining_machines (
  id text PRIMARY KEY,
  name text NOT NULL,
  efficiency numeric NOT NULL,
  precision numeric NOT NULL
);

-- 12. Aplicaciones de engranajes (EngranajCalculator)
CREATE TABLE IF NOT EXISTS public.gear_applications (
  id text PRIMARY KEY,
  name text NOT NULL,
  service_factor numeric NOT NULL,
  description text
);

-- =============================================================================
-- Políticas RLS: Solo lectura pública (SELECT) para el catálogo educativo
-- =============================================================================
DO $$
DECLARE
  tbl text;
  tables text[] := ARRAY[
    'resource_categories', 'processes', 'resources', 'tools',
    'quizzes', 'quiz_questions', 'cutting_materials', 'materials',
    'forging_processes', 'machining_tools', 'machining_machines', 'gear_applications'
  ];
BEGIN
  FOREACH tbl IN ARRAY tables LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', tbl);
    EXECUTE format('DROP POLICY IF EXISTS "Public read access" ON public.%I;', tbl);
    EXECUTE format('CREATE POLICY "Public read access" ON public.%I FOR SELECT TO anon, authenticated USING (true);', tbl);
  END LOOP;
END $$;

-- =============================================================================
-- Datos iniciales (Seed)
-- =============================================================================

INSERT INTO public.resource_categories (id, name, icon) VALUES
  ('remocion', 'Procesos de Remoción', '⚙️'),
  ('conformado', 'Procesos de Conformado', '🔨'),
  ('union', 'Procesos de Unión', '⚡'),
  ('moldeo', 'Procesos de Moldeo', '🏭')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.processes (id, category, name, description, applications, parameters, advantages, disadvantages, materials, tools, image, simulator) VALUES
  (1, 'remocion', 'Torneado', 'Proceso de mecanizado que utiliza una herramienta de corte para remover material de una pieza en rotación, creando superficies cilíndricas, cónicas y planas.', 'Ejes de transmisión;Cilindros hidráulicos;Conos de precisión;Roscas métricas y especiales', 'Velocidad de corte (Vc);Avance por revolución (f);Profundidad de pasada (ap);Ángulo de ataque', 'Alta precisión dimensional (±0.01mm);Excelente acabado superficial (Ra 0.8-3.2μm);Versatilidad en geometrías;Productividad elevada', 'Limitado a piezas de revolución;Requiere sujeción rígida;Desgaste de herramientas', 'Aceros al carbono;Aceros inoxidables;Aleaciones de aluminio;Latón y bronce', 'Plaquitas de carburo;Herramientas de acero rápido;Cerámicas;Diamante PCD', '🔄', 'mecanizado-simulator'),
  (2, 'remocion', 'Fresado', 'Proceso de mecanizado con herramienta rotativa multifilosa que remueve material mediante movimientos de avance, permitiendo crear formas complejas.', 'Superficies planas y perfiladas;Ranuras y chaveteros;Engranajes;Moldes y matrices', 'Velocidad de husillo (n);Avance por diente (fz);Profundidad axial (ap);Profundidad radial (ae)', 'Formas geométricas complejas;Alta productividad;Precisión dimensional excelente;Acabados diversos', 'Mayor complejidad de sujeción;Vibraciones en voladizo;Costo de herramientas', 'Aceros templados;Aleaciones ligeras;Materiales compuestos;Polímeros técnicos', 'Fresas de carburo;Fresas de acero rápido;Fresas de diamante;Fresas cerámicas', '⚙️', 'mecanizado-simulator'),
  (3, 'remocion', 'Taladrado', 'Proceso para crear agujeros cilíndricos mediante una herramienta rotativa con movimiento de avance axial.', 'Agujeros pasantes y ciegos;Avellanados y escariados;Roscado interior;Perforaciones de precisión', 'Velocidad de corte;Avance por revolución;Refrigeración;Ángulo de punta', 'Simplicidad operativa;Rapidez de ejecución;Precisión en diámetros;Bajo costo', 'Limitado a geometrías circulares;Evacuación de viruta;Desgaste en punta', 'Aceros de construcción;Fundiciones;Aleaciones no ferrosas;Materiales compuestos', 'Brocas helicoidales;Brocas de centrar;Escariadores;Machos de roscar', '🕳️', NULL),
  (4, 'remocion', 'Rectificado', 'Proceso de acabado que utiliza granos abrasivos para obtener tolerancias muy estrechas y acabados superficiales excepcionales.', 'Superficies de precisión;Rodamientos;Herramientas de corte;Calibres y patrones', 'Velocidad de muela;Avance de mesa;Profundidad de pasada;Refrigeración', 'Tolerancias muy estrechas (±0.002mm);Acabado superficial superior (Ra 0.1-0.8μm);Materiales duros;Corrección geométrica', 'Baja velocidad de remoción;Costo elevado;Requiere balanceado;Desgaste de muela', 'Aceros templados;Carburos cementados;Cerámicas técnicas;Materiales endurecidos', 'Muelas de óxido de aluminio;Muelas de carburo de silicio;Muelas de diamante;Muelas CBN', '💎', NULL),
  (5, 'conformado', 'Forjado', 'Proceso de deformación plástica que mejora las propiedades mecánicas del material mediante aplicación de fuerzas compresivas.', 'Bielas de motor;Cigüeñales;Herramientas manuales;Componentes aeroespaciales', 'Temperatura de forja;Fuerza aplicada;Velocidad de deformación;Reducción por pasada', 'Resistencia mecánica superior;Fibra metálica continua;Propiedades isotrópicas;Eliminación de porosidad', 'Requiere altas temperaturas;Equipos de gran potencia;Limitaciones geométricas;Oxidación superficial', 'Aceros al carbono;Aceros aleados;Aleaciones de aluminio;Superaleaciones', 'Matrices cerradas;Estampas;Yunques;Prensas hidráulicas', '🔨', 'forjado-simulator'),
  (6, 'conformado', 'Estampado', 'Proceso de conformado de láminas metálicas mediante matriz y punzón para obtener formas tridimensionales.', 'Carrocerías automotrices;Envases metálicos;Componentes electrónicos;Utensilios domésticos', 'Fuerza de prensado;Velocidad de conformado;Lubricación;Radio de curvatura', 'Alta productividad;Precisión dimensional;Acabado superficial;Automatización', 'Costo de herramental;Limitaciones de espesor;Retorno elástico;Defectos superficiales', 'Aceros de bajo carbono;Aleaciones de aluminio;Latón;Aceros inoxidables', 'Matrices progresivas;Punzones;Prensas mecánicas;Sistemas de alimentación', '📋', NULL),
  (7, 'conformado', 'Laminado', 'Reducción de espesor mediante compresión entre rodillos, proceso fundamental en la industria siderúrgica.', 'Láminas y chapas;Perfiles estructurales;Barras y varillas;Alambre', 'Reducción por pasada;Temperatura de laminado;Velocidad de laminado;Tensión de bobinado', 'Producción continua;Control dimensional;Propiedades mejoradas;Economía de escala', 'Inversión inicial alta;Limitaciones geométricas;Defectos superficiales;Tensiones residuales', 'Aceros al carbono;Aceros inoxidables;Aleaciones de aluminio;Cobre y aleaciones', 'Rodillos de trabajo;Rodillos de apoyo;Guías laterales;Sistemas de refrigeración', '📏', NULL),
  (8, 'conformado', 'Extrusión', 'Proceso de conformado que fuerza el material a través de una matriz para obtener perfiles de sección constante.', 'Perfiles arquitectónicos;Tubos y conductos;Barras de sección especial;Componentes automotrices', 'Presión de extrusión;Temperatura del tocho;Velocidad de extrusión;Relación de extrusión', 'Perfiles complejos;Tolerancias estrechas;Acabado superficial;Propiedades uniformes', 'Costo de matrices;Limitaciones de longitud;Defectos internos;Residuos de proceso', 'Aleaciones de aluminio;Aleaciones de magnesio;Polímeros termoplásticos;Aleaciones de cobre', 'Matrices de extrusión;Contenedores;Prensas hidráulicas;Sistemas de calentamiento', '🔀', NULL)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.resources (id, title, description, type, category, size, pages, items, duration, updated, download_url, view_url) VALUES
  (1, 'Manual de Procesos de Manufactura', 'Guía técnica completa sobre torneado, fresado, forjado y control dimensional ISO.', 'pdf', 'remocion', '4.2 MB', 86, NULL, NULL, '2026-01-15', 'https://www.iso.org/standard/45975.html', 'https://www.iso.org/standard/45975.html'),
  (2, 'Tablas de Velocidades de Corte y Avances', 'Referencia rápida de parámetros Vc, RPM y avances recomendados por material.', 'pdf', 'remocion', '1.8 MB', 24, NULL, NULL, '2026-02-10', 'https://www.sandvik.coromant.com', 'https://www.sandvik.coromant.com'),
  (3, 'Galería Técnica de Procesos Industriales', 'Colección de diagramas y esquemas de conformado, soldadura y mecanizado CNC.', 'gallery', 'conformado', NULL, NULL, 32, NULL, '2026-03-01', 'https://es.wikipedia.org/wiki/Mecanizado', 'https://es.wikipedia.org/wiki/Mecanizado'),
  (4, 'Video: Introducción a Soldadura TIG y MIG', 'Comparativa práctica de gases de protección, amperaje y defectología común.', 'video', 'union', NULL, NULL, NULL, '18 min', '2026-03-20', 'https://www.aws.org', 'https://www.aws.org')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.tools (id, title, type, process_name, url, icon, available) VALUES
  (1, 'Simulador de Mecanizado CNC', 'simulator', 'torneado', '/herramientas/mecanizado-simulator', '⚙️', true),
  (2, 'Simulador de Forjado', 'simulator', 'forjado', '/herramientas/forjado-simulator', '🔨', true),
  (3, 'Calculadora de Velocidad de Corte', 'calculator', 'torneado', '/herramientas/velocidad-corte', '🔧', true),
  (4, 'Calculadora de Tolerancias ISO', 'calculator', 'rectificado', '/herramientas/tolerancia-calculator', '📐', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.quizzes (id, title, description, process_id) VALUES
  ('soldadura', 'Quiz de Soldadura', 'Evalúa tus conocimientos sobre procesos SMAW, GMAW, GTAW y control de defectos.', 1)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.quiz_questions (id, quiz_id, question_text, options, correct_option, explanation, level) VALUES
  ('sol-b-1', 'soldadura', '¿Qué gas inerte se utiliza habitualmente como protección en soldadura TIG (GTAW)?', '["Argón", "Oxígeno puro", "Hidrógeno", "Nitrógeno"]'::jsonb, 0, 'El argón puro proporciona un arco estable y protege el baño de fusión sin reaccionar con el metal.', 'Básico'),
  ('sol-b-2', 'soldadura', '¿Qué significa la sigla SMAW en procesos de soldadura?', '["Soldadura por arco con electrodo revestido", "Soldadura con gas inerte de tungsteno", "Soldadura por resistencia por puntos", "Soldadura por haz láser"]'::jsonb, 0, 'SMAW corresponde a Shielded Metal Arc Welding (electrodo revestido).', 'Básico'),
  ('sol-b-3', 'soldadura', '¿Cuál es la función principal del revestimiento en un electrodo SMAW?', '["Generar gas protector y escoria que protegen el cordón", "Aumentar el peso del electrodo", "Reducir la conductividad eléctrica del núcleo", "Enfriar bruscamente el metal base"]'::jsonb, 0, 'El fundente del revestimiento estabiliza el arco, genera atmósfera protectora y forma escoria.', 'Básico'),
  ('sol-i-1', 'soldadura', '¿Qué defecto de soldadura suele producirse por humedad excesiva en electrodos básicos?', '["Porosidad y fisuración inducida por hidrógeno", "Exceso de penetración", "Mordedura por baja corriente", "Falta de fusión por voltaje alto"]'::jsonb, 0, 'La humedad introduce hidrógeno atómico en el baño fundido, generando poros y grietas en frío.', 'Intermedio'),
  ('sol-i-2', 'soldadura', 'En soldadura GMAW (MIG/MAG) sobre acero al carbono, ¿qué mezcla de gas es estándar?', '["Argón + CO₂ (ej. 80/20)", "Helio 100%", "Oxígeno 100%", "Nitrógeno + Aire"]'::jsonb, 0, 'La mezcla Ar/CO₂ combina estabilidad de arco con buena penetración y bajo nivel de salpicaduras.', 'Intermedio'),
  ('sol-a-1', 'soldadura', '¿Qué ensayo no destructivo es más adecuado para detectar discontinuidades volumétricas internas en soldaduras de gran espesor?', '["Radiografía industrial (RT) o Ultrasonido (UT)", "Líquidos penetrantes (PT)", "Inspección visual (VT)", "Partículas magnéticas (MT)"]'::jsonb, 0, 'RT y UT permiten inspeccionar el volumen interno de la junta, mientras PT/MT son superficiales o subsuperficiales.', 'Avanzado')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.cutting_materials (id, name, key, recommended_speed, color) VALUES
  ('1', 'Acero al Carbono (AISI 1045)', 'acero', 120, '#3b82f6'),
  ('2', 'Aluminio 6061-T6', 'aluminio', 300, '#10b981'),
  ('3', 'Acero Inoxidable 304', 'inoxidable', 75, '#f59e0b'),
  ('4', 'Latón / Bronce', 'bronce', 180, '#8b5cf6'),
  ('5', 'Titanio Grado 2', 'titanio', 45, '#ef4444')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.materials (
  id, name, key, category, density, young_modulus, yield_strength, ultimate_strength,
  elongation, hardness, machinability, temp_min, temp_max, resistance,
  thermal_conductivity, specific_heat, melting_point, cost,
  applications, advantages, disadvantages
) VALUES
  ('acero-1045', 'Acero al Carbono AISI 1045', 'acero', 'Aceros', 7.85, 205, 530, 625, 16, 200, 65, 850, 1200, 120, 49.8, 486, 1520, 2.5, ARRAY['Ejes de transmisión', 'Engranajes', 'Bielas'], ARRAY['Alta resistencia mecánica', 'Buen costo-beneficio', 'Templable'], ARRAY['Susceptible a corrosión', 'Peso elevado']),
  ('aluminio-6061', 'Aluminio 6061-T6', 'aluminio', 'Aleaciones Ligeras', 2.70, 68.9, 276, 310, 12, 95, 90, 350, 500, 60, 167, 896, 652, 4.0, ARRAY['Estructuras aeroespaciales', 'Chasis ligeros', 'Carcasas CNC'], ARRAY['Baja densidad', 'Excelente maquinabilidad', 'Alta resistencia a la corrosión'], ARRAY['Menor módulo elástico', 'Menor resistencia a alta temperatura']),
  ('acero-304', 'Acero Inoxidable AISI 304', 'inoxidable', 'Aceros Inoxidables', 8.00, 193, 215, 505, 40, 180, 45, 900, 1200, 140, 16.2, 500, 1450, 5.5, ARRAY['Industria alimentaria', 'Tuberías químicas', 'Equipos médicos'], ARRAY['Excelente resistencia a la corrosión', 'Alta ductilidad'], ARRAY['Endurecimiento por trabajo', 'Menor conductividad térmica']),
  ('titanio-gr2', 'Titanio Grado 2', 'titanio', 'Aleaciones Especiales', 4.51, 105, 275, 345, 20, 160, 30, 750, 950, 150, 16.4, 523, 1665, 28.0, ARRAY['Implantes biomédicos', 'Componentes aeronáuticos', 'Intercambiadores marinos'], ARRAY['Alta relación resistencia/peso', 'Biocompatibilidad', 'Inmune a agua salina'], ARRAY['Costo muy elevado', 'Difícil de mecanizar']),
  ('cobre-c101', 'Cobre Electrolítico C101', 'cobre', 'No Ferrosos', 8.94, 117, 70, 220, 45, 85, 70, 700, 900, 75, 391, 385, 1085, 9.5, ARRAY['Conductores eléctricos', 'Disipadores térmicos', 'Bujes'], ARRAY['Máxima conductividad eléctrica y térmica', 'Muy dúctil'], ARRAY['Baja resistencia mecánica', 'Alta densidad'])
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.forging_processes (id, name, key, efficiency, uniformity) VALUES
  (1, 'Forjado Libre (Matriz Abierta)', 'libre', 0.78, 0.72),
  (2, 'Forjado en Estampa (Matriz Cerrada)', 'estampa', 0.92, 0.94),
  (3, 'Forjado Isotérmico', 'isotermico', 0.96, 0.98)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.machining_tools (id, name, durability, speed) VALUES
  ('hss', 'Acero Rápido (HSS)', 45, 80),
  ('carburo', 'Carburo Cementado (HM)', 85, 220),
  ('ceramica', 'Cerámica Técnica', 95, 380)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.machining_machines (id, name, efficiency, precision) VALUES
  ('torno-cnc', 'Torno CNC 3 Ejes', 92, 97),
  ('fresadora-cnc', 'Centro de Mecanizado Vertical', 94, 98),
  ('torno-conv', 'Torno Convencional', 78, 86)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.gear_applications (id, name, service_factor, description) VALUES
  ('general', 'Uso General (Carga Uniforme)', 1.25, 'Transmisiones continuas con motor eléctrico y carga uniforme'),
  ('pesado', 'Servicio Pesado (Choques)', 1.75, 'Maquinaria pesada, trituradoras y cargas con impacto'),
  ('intermitente', 'Servicio Intermitente', 1.00, 'Operación ocasional de menos de 3 horas al día'),
  ('precision', 'Alta Precisión / Alta Velocidad', 1.50, 'Reductores industriales de precisión y robótica')
ON CONFLICT (id) DO NOTHING;
