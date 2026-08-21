import type { LL2Launcher, LL2ListResponse, Rocket } from '@/types/rocket'

const BASE_URL = 'https://lldev.thespacedevs.com/2.2.0'
const FALLBACK = '—' // teks default kalau data kosong

function normalizeRocket(raw: LL2Launcher): Rocket {
    return {
        id: String(raw.id),
        name: raw.full_name || 'Unknown Rocket',
        description: raw.description || 'No description available.',
        imageUrl: raw.image_url || null,
        costPerLaunch: raw.launch_cost ? `$${raw.launch_cost}` : FALLBACK,
        country: raw.manufacturer?.country_code || FALLBACK,
        firstFlight: raw.maiden_flight || FALLBACK,
    }
}

export async function fetchRockets(): Promise<Rocket[]> {
    const url = `${BASE_URL}/config/launcher/?manufacturer__name=SpaceX&mode=detailed&limit=20`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Failed to fetch rockets: ${res.status}`)
    const data: LL2ListResponse = await res.json()
    return data.results.map(normalizeRocket)
}

export async function fetchRocketById(id: string): Promise<Rocket> {
    const res = await fetch(`${BASE_URL}/config/launcher/${id}/?mode=detailed`)
    if (!res.ok) throw new Error(`Failed to fetch rocket ${id}: ${res.status}`)
    const raw: LL2Launcher = await res.json()
    return normalizeRocket(raw)
}