import { SectionHeader } from '../../../../components/ui/SectionHeader';
import { ViewAllLink } from '../ViewAllLink';
import { AuthorList } from './AuthorList';
import { PromoCards } from './PromoCards';

export function Featured() {
  return (
    <section className="pb-20" aria-label="Featured">
      <div className="page-container">
        <PromoCards />
        <SectionHeader title="Featured Authors" action={<ViewAllLink />} />
        <AuthorList />
      </div>
    </section>
  );
}
