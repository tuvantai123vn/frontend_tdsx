export default function Reports(){
  function download(){
    window.location.href = import.meta.env.VITE_API_BASE + '/reports/weekly'
  }
  return (
    <div className="p-4">
      <button className="px-3 py-1 rounded border" onClick={download}>Xuất báo cáo tuần (Excel)</button>
    </div>
  )
}
