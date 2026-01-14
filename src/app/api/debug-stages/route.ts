import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
    const supabase = await createClient()
    const { data: stages, error } = await supabase
        .from('pipeline_stages')
        .select('*')
        .order('order', { ascending: true })

    if (error) {
        return NextResponse.json({ error }, { status: 500 })
    }

    return NextResponse.json({ stages })
}
