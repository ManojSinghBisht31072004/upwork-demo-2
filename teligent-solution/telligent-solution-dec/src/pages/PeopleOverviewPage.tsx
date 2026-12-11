import PillarOverviewTemplate from '@/src/components/PillarOverviewTemplate';
import { PILLAR_OVERVIEWS } from '@/src/data/services';

export default function PeopleOverviewPage() {
  return <PillarOverviewTemplate pillar={PILLAR_OVERVIEWS.people} />;
}
