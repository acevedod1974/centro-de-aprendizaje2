import { supabase } from "../supabaseClient";
import { Resource } from "../components/resourcesData";

export interface ResourceCategoryDTO {
  id: string;
  name: string;
  icon: string;
}

export interface CuttingMaterialDTO {
  id: string;
  name: string;
  key: string;
  recommended_speed: number;
  color: string;
}

export interface ForgingMaterialDTO {
  id: number;
  name: string;
  key: string;
  temp_min: number;
  temp_max: number;
  resistance: number;
}

export interface ForgingProcessDTO {
  id: number;
  name: string;
  key: string;
  efficiency: number;
  uniformity: number;
}

export interface MachiningMaterialDTO {
  id: string;
  name: string;
  hardness: number;
  machinability: number;
}

export interface ToolMaterialDTO {
  id: string;
  name: string;
  durability: number;
  speed: number;
}

export interface MachineTypeDTO {
  id: string;
  name: string;
  efficiency: number;
  precision: number;
}

export async function fetchCuttingMaterials(): Promise<CuttingMaterialDTO[]> {
  const { data, error } = await supabase.from("cutting_materials").select("*");
  if (error || !data) {
    throw error ?? new Error("No se pudieron cargar los materiales de corte.");
  }
  return data as CuttingMaterialDTO[];
}

export async function fetchForgingData(): Promise<{
  materials: ForgingMaterialDTO[];
  processes: ForgingProcessDTO[];
}> {
  const [matRes, procRes] = await Promise.all([
    supabase.from("materials").select("*"),
    supabase.from("forging_processes").select("*"),
  ]);
  if (matRes.error || !matRes.data) {
    throw matRes.error ?? new Error("No se pudieron cargar materiales de forjado.");
  }
  if (procRes.error || !procRes.data) {
    throw procRes.error ?? new Error("No se pudieron cargar procesos de forjado.");
  }
  return {
    materials: matRes.data as ForgingMaterialDTO[],
    processes: procRes.data as ForgingProcessDTO[],
  };
}

export async function fetchMachiningData(): Promise<{
  materials: MachiningMaterialDTO[];
  tools: ToolMaterialDTO[];
  machines: MachineTypeDTO[];
}> {
  const [matRes, toolRes, machineRes] = await Promise.all([
    supabase.from("materials").select("*"),
    supabase.from("machining_tools").select("*"),
    supabase.from("machining_machines").select("*"),
  ]);
  if (matRes.error) {
    throw new Error(
      "No se pudieron cargar los materiales de pieza. Detalle: " +
        matRes.error.message
    );
  }
  if (toolRes.error) {
    throw new Error(
      "No se pudieron cargar los materiales de herramienta. Detalle: " +
        toolRes.error.message
    );
  }
  if (machineRes.error) {
    throw new Error("No se pudieron cargar los tipos de máquina.");
  }
  return {
    materials: (matRes.data || []) as MachiningMaterialDTO[],
    tools: (toolRes.data || []) as ToolMaterialDTO[],
    machines: (machineRes.data || []) as MachineTypeDTO[],
  };
}

export async function fetchResourcesCatalog(): Promise<{
  resources: Resource[];
  categories: ResourceCategoryDTO[];
}> {
  const [resResult, catResult] = await Promise.all([
    supabase.from("resources").select("*").order("id", { ascending: true }),
    supabase
      .from("resource_categories")
      .select("id, name, icon")
      .order("id", { ascending: true }),
  ]);
  if (resResult.error) {
    throw new Error(
      "No se pudieron cargar los recursos. Intenta de nuevo más tarde."
    );
  }
  const resources = (resResult.data || []).map(
    (r: Resource & { downloadUrl?: string; viewUrl?: string }) => ({
      ...r,
      download_url: r.download_url || r.downloadUrl,
      view_url: r.view_url || r.viewUrl,
    })
  ) as Resource[];

  return {
    resources,
    categories: catResult.error
      ? []
      : ((catResult.data || []) as ResourceCategoryDTO[]),
  };
}

export interface GearMaterialDTO {
  id: string;
  name: string;
  density: number;
  yield_strength?: number;
  ultimate_strength?: number;
  hardness?: number;
}

export interface GearApplicationDTO {
  id: string;
  name: string;
  service_factor?: number;
  description?: string;
}

export async function fetchGearCatalog(): Promise<{
  materials: GearMaterialDTO[];
  applications: GearApplicationDTO[];
}> {
  const [matRes, appRes] = await Promise.all([
    supabase.from("materials").select("*"),
    supabase.from("gear_applications").select("*"),
  ]);

  if (matRes.error) {
    throw new Error("No se pudieron cargar los materiales.");
  }
  if (appRes.error) {
    throw new Error("No se pudieron cargar los tipos de aplicación.");
  }

  const materials: GearMaterialDTO[] = (matRes.data || []).map((mat) => ({
    ...mat,
    density: Number(mat.density),
    yield_strength:
      mat.yield_strength !== null && mat.yield_strength !== undefined
        ? Number(mat.yield_strength)
        : undefined,
    ultimate_strength:
      mat.ultimate_strength !== null && mat.ultimate_strength !== undefined
        ? Number(mat.ultimate_strength)
        : undefined,
    hardness:
      mat.hardness !== null && mat.hardness !== undefined
        ? Number(mat.hardness)
        : undefined,
  }));

  const applications: GearApplicationDTO[] = (appRes.data || []).map((app) => ({
    ...app,
    service_factor:
      app.service_factor !== null && app.service_factor !== undefined
        ? Number(app.service_factor)
        : app.servicefactor !== null && app.servicefactor !== undefined
        ? Number(app.servicefactor)
        : undefined,
  }));

  return { materials, applications };
}

export interface MaterialCatalogDTO {
  id: string;
  name: string;
  category: string;
  density?: number;
  young_modulus?: number;
  yield_strength?: number;
  ultimate_strength?: number;
  elongation?: number;
  hardness?: number;
  thermal_conductivity?: number;
  specific_heat?: number;
  melting_point?: number;
  cost?: number;
  applications?: string[];
  advantages?: string[];
  disadvantages?: string[];
}

export async function fetchMaterialsCatalog(): Promise<MaterialCatalogDTO[]> {
  const { data, error } = await supabase.from("materials").select("*");
  if (error) {
    throw new Error("No se pudieron cargar los materiales desde la base de datos.");
  }
  return (data || []) as MaterialCatalogDTO[];
}

export interface SoldaduraQuizDTO {
  id: string;
  title: string;
  description: string;
}

export interface SoldaduraQuestionDTO {
  id: string;
  question_text: string;
  options: string[];
  correct_option: number;
  explanation: string;
  level: string;
}

const parseQuestionOptions = (rawOptions: unknown): string[] => {
  if (Array.isArray(rawOptions)) return rawOptions.map(String);
  if (typeof rawOptions === "string") {
    try {
      const parsed = JSON.parse(rawOptions);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  }
  return [];
};

export async function fetchSoldaduraQuiz(level: string): Promise<{
  quiz: SoldaduraQuizDTO;
  questions: SoldaduraQuestionDTO[];
}> {
  const { data: quizData, error: quizError } = await supabase
    .from("quizzes")
    .select("id, title, description")
    .eq("title", "Quiz de Soldadura")
    .single();

  if (quizError || !quizData) {
    throw new Error("No se pudo cargar el quiz de soldadura.");
  }

  const { data: questionsData, error: questionsError } = await supabase
    .from("quiz_questions")
    .select("id, question_text, options, correct_option, explanation, level")
    .eq("quiz_id", quizData.id)
    .eq("level", level)
    .order("created_at", { ascending: true });

  if (questionsError || !questionsData) {
    throw new Error("No se pudieron cargar las preguntas del quiz.");
  }

  const questions: SoldaduraQuestionDTO[] = questionsData.map((q) => ({
    ...q,
    options: parseQuestionOptions(q.options),
  }));

  return {
    quiz: quizData as SoldaduraQuizDTO,
    questions,
  };
}
