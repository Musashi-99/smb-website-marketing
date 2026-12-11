import { LegalPage } from '@/components/LegalPage';
import { meta } from '@/components/seo';

export const metadata = meta({ title: 'Terms', description: 'Terms of service, awaiting approved legal content.', path: '/terms/', index: false });

export default function Terms() {
  return (
    <LegalPage
      title="Terms of service"
      sections={['Parties and definitions', 'The service', 'Accounts and responsibilities', 'Plans, fees and trials', 'Customer data', 'Acceptable use', 'Availability and support', 'Liability', 'Ending the agreement', 'Governing law']}
    />
  );
}
