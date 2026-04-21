import StatCard from "@/components/ui/StatCard"
import {GameStat} from "@/types"
import Link from "next/link"
export default function HomePage(){
  const stats:GameStat[]=[
    {label:"Players online",value:"__"},
    {label:"Games played",value:"__"},
    { label: "Questions",value: "50" },
  ]
  return(
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold mb-4"> CodeQuest</h1>
      <p className="text-white/50 mb-12 text-lg">The multiplayer coding challenge game</p>
      <div className="flex gap-12">
        {stats.map(s=><StatCard key={s.label} stat={s} />)}
      </div>
      <div className="flex gap-4 mt-12">
        <Link href="/auth/login"
          className="px-8 py-3 rounded-xl bg-white text-black
          font-semibold hover:bg-white/90 hover:scale-105
          transition-all duration-200">
          Play now →
        </Link>

        <Link href="/auth/signup"
          className="px-8 py-3 rounded-xl border border-white/20
          text-white hover:bg-white/10 transition-all duration-200">
          Create account
        </Link>
      </div>
    </main>
  )
}