import Rewards from '@/sections/Rewards';
import { PageTransition } from '@/components/PageTransition';

export default function RewardsPage() {
  return (
    <PageTransition>
      <div id="rewards" className="pt-20">
        <Rewards />
      </div>
    </PageTransition>
  );
}
