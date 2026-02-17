import CtaBanner from "./CtaBanner";
import FeaturesGrid from "./FeaturesGrid";
import HeroA from "./HeroA";
import { BridgeSection } from "../../types/bridge";

type ComponentResolverProps = {
  sections: BridgeSection[];
};

export default function ComponentResolver({ sections }: ComponentResolverProps) {
  return (
    <>
      {sections.map((section, index) => {
        const key = `${section.type}-${index}`;
        if (section.type === "hero_a") return <HeroA key={key} data={section.data} />;
        if (section.type === "features_grid") return <FeaturesGrid key={key} data={section.data} />;
        if (section.type === "cta_banner") return <CtaBanner key={key} data={section.data} />;
        return null;
      })}
    </>
  );
}
