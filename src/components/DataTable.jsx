export default function DataTable({ rows }){
  const headers = rows && rows[0] ? Object.keys(rows[0]) : [];
  return (
    <div className="overflow-auto rounded border">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100 dark:bg-zinc-800">
          <tr>
            {headers.map(h=> <th key={h} className="text-left px-3 py-2 capitalize">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r,i)=> (
            <tr key={i} className="even:bg-gray-50 dark:even:bg-zinc-800/40">
              {headers.map(h=> <td key={h} className="px-3 py-2 whitespace-nowrap">{String(r[h] ?? '')}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
