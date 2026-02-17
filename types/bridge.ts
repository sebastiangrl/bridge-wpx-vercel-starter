export type BridgeSectionType = "hero_a" | "features_grid" | "cta_banner";

export interface BridgeSection {
  type: BridgeSectionType | string;
  data: Record<string, string>;
}

export interface BridgePageResponse {
  id: number;
  slug: string;
  title: string;
  updated: string;
  status: string;
  layout: {
    sections: BridgeSection[];
  };
}
