import type {GameStat} from "@/types"
interface StatCardProps{
    stat:GameStat;
}
export default function StatCard({stat}:StatCardProps){
    return (
        <div className="text-center">
            <div className="text-3xl font-bold">{stat.value}</div>
            <div className="text-white/40 text-sm mt-1">{stat.label}</div>
        </div>
    )
}

