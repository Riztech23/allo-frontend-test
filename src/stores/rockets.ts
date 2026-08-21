import { defineStore } from 'pinia'
import { fetchRockets } from '@/services/spacexApi'
import type { Rocket } from '@/types/rocket'

type Status = 'idle' | 'loading' | 'success' | 'error'

export const useRocketStore = defineStore('rockets', {
    state: () => ({
        rockets: [] as Rocket[],
        customRockets: [] as Rocket[],
        status: 'idle' as Status,
        errorMessage: '',
        search: '',
    }),
    getters: {
        filteredRockets: (state): Rocket[] => {
            const list = [...state.customRockets, ...state.rockets]
            if (!state.search.trim()) return list
            const q = state.search.toLowerCase()
            return list.filter(
                (r) => r.name.toLowerCase().includes(q) || r.description.toLowerCase().includes(q)
            )
        },
    },
    actions: {
        async loadRockets() {
            this.status = 'loading'
            this.errorMessage = ''
            try {
                this.rockets = await fetchRockets()
                this.status = 'success'
            } catch (err) {
                this.status = 'error'
                this.errorMessage = err instanceof Error ? err.message : 'Unknown error'
            }
        },
        addRocket(rocket: Rocket) {
            this.customRockets.unshift(rocket)
        },
    },
})