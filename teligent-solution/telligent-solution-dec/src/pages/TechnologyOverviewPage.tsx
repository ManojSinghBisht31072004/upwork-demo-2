import PillarOverviewTemplate from '@/src/components/PillarOverviewTemplate';
import { PILLAR_OVERVIEWS } from '@/src/data/services';

export default function TechnologyOverviewPage() {
  return <PillarOverviewTemplate pillar={PILLAR_OVERVIEWS.technology} />;
}
