export default function ProjectCard({ title, stack, description }) {
  return (
    <div className="card h-full">
      <div className="mb-3 flex items-start justify-between">
        <h3 className="text-lg font-semibold text-navy">{title}</h3>
      </div>
      <p className="text-sm text-slate-600 mb-3">{description}</p>
      <div className="text-xs font-medium text-slate-700">
        {stack}
      </div>
    </div>
  );
}


