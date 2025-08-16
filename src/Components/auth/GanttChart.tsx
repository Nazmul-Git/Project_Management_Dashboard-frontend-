import { Timeline, TimelineHeaders, SidebarHeader, DateHeader } from 'react-gantt-timeline';
import { Task } from '@/lib/services/taskApi';

export default function GanttChart({ tasks }: { tasks: Task[] }) {
  const items = tasks.map((task) => ({
    id: task.id,
    title: task.title,
    start: new Date(task.startDate),
    end: new Date(task.endDate),
  }));

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="font-bold mb-4">Project Timeline</h3>
      <Timeline items={items}>
        <TimelineHeaders>
          <SidebarHeader>
            {({ getRootProps }) => (
              <div {...getRootProps()} className="font-bold">
                Task
              </div>
            )}
          </SidebarHeader>
          <DateHeader unit="day" />
        </TimelineHeaders>
      </Timeline>
    </div>
  );
}