import { LegalPage } from '@/components/LegalPage';
import { meta } from '@/components/seo';

export const metadata = meta({ title: 'Privacy', description: 'Privacy policy, awaiting approved legal content.', path: '/privacy/', index: false });

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      sections={['Who we are', 'What data is collected', 'Why it is used and on what basis', 'Who it is shared with', 'Where it is stored and for how long', 'Cookies and analytics', 'Your rights and how to use them', 'Contact']}
    />
  );
}
