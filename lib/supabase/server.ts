import {createServerClient} from "@supabase/ssr"
import {cookies} from "next/headers"
export async function createClient(){
    const cookieStore =await cookies()
    return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies:{
                getAll(){
                    return cookieStore.getAll()
                },
                setAll(cokkiesToSet){
                    try{
                        cokkiesToSet.forEach(cookie=>{
                            cookieStore.set(cookie.name,cookie.value,{
                                ...cookie.options,
                                path: cookie.options?.path ?? "/"
                            })
                        })
                    } catch{}

                },
                   
            },
        }
    )
}