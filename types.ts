
export interface FlowerData {
  id: string;
  x: number;
  y: number;
  color: string;
  petalCount: number;
  petalShape: 'oval' | 'pointy' | 'round';
  size: number;
  rotation: number;
  stemHeight: number;
  isBlooming: boolean;
}

export interface GardenState {
  flowers: FlowerData[];
  selectedFlowerId: string | null;
  isGenerating: boolean;
}
