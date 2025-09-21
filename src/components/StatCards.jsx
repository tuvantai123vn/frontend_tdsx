export default function StatCards({ stats }){
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((s,i)=> (
        <div key={i} className="rounded-2xl shadow p-4 bg-white dark:bg-zinc-800">
          <div className="text-sm text-gray-500 dark:text-gray-300">{s.title}</div>
          <div className="text-2xl font-semibold">{s.value}</div>
        </div>
      ))}
    </div>
  );
}
