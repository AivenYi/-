import Membership from '@/sections/Membership';
import { PageTransition } from '@/components/PageTransition';

export default function MembershipPage() {
  return (
    <PageTransition>
      <div id="membership" className="pt-20">
        <Membership />
      </div>
    </PageTransition>
  );
}
