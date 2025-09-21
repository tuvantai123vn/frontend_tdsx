import { useEffect, useMemo, useState } from 'react'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-quartz.css'
import dayjs from 'dayjs'
import { message, DatePicker, Select } from 'antd'
import api from '../lib/api'
import { useTranslation } from 'react-i18next'

export default function ProductionGrid(){
  const { t } = useTranslation()
  const [rowData,setRowData] = useState<any[]>([])
  const [dept, setDept] = useState('ALL')
  const [date, setDate] = useState(dayjs().format('YYYY-MM-DD'))

  useEffect(()=>{ fetchData() },[dept, date])

  async function fetchData(){
    const { data } = await api.get('/production')
    const filtered = data.filter((r:any)=>{
      const sameDay = r.NGAY_BAT_DAU && dayjs(r.NGAY_BAT_DAU).isSame(dayjs(date),'day')
      const sameDept = dept==='ALL' || r.BO_PHAN===dept
      return sameDept && sameDay
    })
    setRowData(filtered)
  }

  const colDefs = useMemo(()=>[
    { field: 'MA_VI_TINH', headerName: t('code'), editable: true },
    { field: 'MA_SAN_PHAM', headerName: t('sku'), editable: true },
    { field: 'DON_CHI_LENH', headerName: t('workOrder'), editable: true },
    { field: 'BO_PHAN', headerName: t('department'), editable: true },
    { field: 'NGAY_BAT_DAU', headerName: t('startDate'), editable: true },
    { field: 'NGAY_KET_THUC', headerName: t('endDate'), editable: true },
    { field: 'SL_TONG', headerName: t('qtyTotal'), editable: true },
    { field: 'SL_DA_LAM', headerName: t('qtyDone'), editable: true },
    { field: 'GHI_CHU', headerName: t('note'), editable: true },
  ],[t])

  async function onSave(){
    const invalid = rowData.filter(r=>{
      const isSun = (d:string)=> d && dayjs(d).day()===0
      return isSun(r.NGAY_BAT_DAU) || isSun(r.NGAY_KET_THUC)
    })
    if (invalid.length) return message.error(t('noSunday'))
    await api.post('/production/bulk',{ rows: rowData })
    message.success(t('saved'))
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-3 items-center">
        <DatePicker value={dayjs(date)} onChange={(d)=> setDate(d?.format('YYYY-MM-DD')||'')} />
        <Select value={dept} onChange={setDept} style={{ width: 200 }} options={[
          {label:t('allDepartments'), value:'ALL'},
          {label:'IN_MAY', value:'IN_MAY'},
          {label:'LASER', value:'LASER'},
          {label:'QC', value:'QC'},
        ]}/>
        <button className="px-3 py-1 rounded border" onClick={onSave}>{t('save')}</button>
      </div>
      <div className="ag-theme-quartz w-full h-[70vh]">
        <AgGridReact rowData={rowData} columnDefs={colDefs} rowSelection="multiple" enableRangeSelection={true} undoRedoCellEditing={true} />
      </div>
    </div>
  )
}
