import ServicePageTemplate from '@/src/components/ServicePageTemplate';
import { getServiceBySlug } from '@/src/data/services';
import NotFoundPage from './NotFoundPage';

interface ServiceDetailPageProps {
  slug: string;
}

export default function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const service = getServiceBySlug(slug);
  if (!service) {
    return <NotFoundPage />;
  }
  return <ServicePageTemplate service={service} />;
}
