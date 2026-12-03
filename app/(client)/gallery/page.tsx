import { PageHero } from "@/components/client/Content";
import Gallery from "@/components/client/Gallery";

export default function GalleryPage() {
  return <main id="main-content"><PageHero title="ग्यालरी" lead="फाउण्डेशनको यात्राका झलकहरू।" /><section className="site-section mandala-section motif-fan"><div className="site-container"><Gallery /></div><span aria-hidden="true" className="mandala-seal motif-beads" /></section></main>;
}
