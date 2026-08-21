// Bentuk mentah dari response LL2 API
export interface LL2Manufacturer {
    id: number
    name: string
    country_code: string | null
}

export interface LL2Launcher {
    id: number
    full_name: string
    description: string | null
    image_url: string | null
    launch_cost: string | null
    maiden_flight: string | null
    manufacturer: LL2Manufacturer | null
}

export interface LL2ListResponse {
    count: number
    next: string | null
    previous: string | null
    results: LL2Launcher[]
}

// Bentuk yang dipakai di UI, sudah dinormalisasi biar aman dari null
export interface Rocket {
    id: string
    name: string
    description: string
    imageUrl: string | null
    costPerLaunch: string
    country: string
    firstFlight: string
}