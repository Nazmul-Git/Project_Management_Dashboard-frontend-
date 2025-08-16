export default function DashboardLoading() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
      <div className="lg:col-span-2 space-y-4">
        {/* Task Board Skeleton */}
        <div className="grid grid-cols-3 gap-4">
          {['To Do', 'In Progress', 'Done'].map((status) => (
            <div key={status} className="bg-gray-100 rounded-lg p-4">
              <div className="h-8 w-32 bg-gray-200 rounded mb-4 animate-pulse"></div>
              <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                  <div 
                    key={i}
                    className="h-20 bg-white rounded shadow animate-pulse"
                  ></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="lg:col-span-1">
        {/* Gantt Chart Skeleton */}
        <div className="bg-white p-4 rounded-lg shadow h-96">
          <div className="h-8 w-48 bg-gray-200 rounded mb-4 animate-pulse"></div>
          <div className="h-full bg-gray-100 rounded animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}