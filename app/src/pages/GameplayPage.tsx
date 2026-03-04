import Gameplay from '@/sections/Gameplay';
import { PageTransition } from '@/components/PageTransition';

export default function GameplayPage() {
  return (
    <PageTransition>
      <div id="gameplay" className="pt-20">
        <Gameplay />
      </div>
    </PageTransition>
  );
}
