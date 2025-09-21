import { useEffect, useMemo, useState } from 'react'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-quartz.css'
import api from '../lib/api'
import { useTranslation } from 'react-i18next'

export default function MaterialsGrid(){
  const { t } = useTranslation()
  const [rowData,setRowData] = useState<any[]>([])

  useEffect(()=>{ (async()=>{ const { data } = await api.get('/materials'); setRowData(data) })() },[])

  const colDefs = useMemo(()=>[
    { field: 'MA_LIEU', headerName: t('matCode') },
    { field: 'TEN_LIEU', headerName: t('matName') },
    { field: 'DON_VI', headerName: t('unit') },
    { field: 'SL_XIN_MUA', headerName: t('qtyRequest') },
    { field: 'NGAY_XIN_MUA', headerName: t('requestDate') },
    { field: 'NGAY_DU_KIEN_VE', headerName: t('eta') },
    { field: 'SL_NHAN_THUC_TE', headerName: t('qtyReceived') },
    { field: 'NGAY_NHAN_THUC_TE', headerName: t('receivedDate') },
    { field: 'GHI_CHU', headerName: t('note') },
  ],[t])

  return (
    <div className="ag-theme-quartz w-full h-[75vh]">
      <AgGridReact rowData={rowData} columnDefs={colDefs} />
    </div>
  )
}
