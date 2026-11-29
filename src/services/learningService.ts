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
