import Tasks from '@/sections/Tasks';
import { PageTransition } from '@/components/PageTransition';

export default function TasksPage() {
  return (
    <PageTransition>
      <div id="tasks" className="pt-20">
        <Tasks />
      </div>
    </PageTransition>
  );
}
