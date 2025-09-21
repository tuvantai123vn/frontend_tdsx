import { motion } from 'framer-motion'

export default function Dashboard(){
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {[1,2,3].map(i=>(
        <motion.div key={i} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.25, delay:i*0.05}} className="rounded-2xl p-4 border bg-white dark:bg-neutral-900">
          <div className="text-sm opacity-70">KPI {i}</div>
          <div className="text-3xl font-semibold">--</div>
        </motion.div>
      ))}
    </div>
  )
}
