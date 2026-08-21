<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { fetchRocketById } from '@/services/spacexApi'
import { useRocketStore } from '@/stores/rockets'
import type { Rocket } from '@/types/rocket'

const route = useRoute()
const store = useRocketStore()

const rocket = ref<Rocket | null>(null)
const status = ref<'loading' | 'success' | 'error'>('loading')
const errorMessage = ref('')

async function load() {
  const id = route.params.id as string
  status.value = 'loading'

  const local = store.customRockets.find((r) => r.id === id)
  if (local) {
    rocket.value = local
    status.value = 'success'
    return
  }

  try {
    rocket.value = await fetchRocketById(id)
    status.value = 'success'
  } catch (err) {
    status.value = 'error'
    errorMessage.value = err instanceof Error ? err.message : 'Unknown error'
  }
}

onMounted(load)
</script>

<template>
  <v-container>
    <v-btn
      variant="text"
      prepend-icon="mdi-arrow-left"
      class="mb-4"
      to="/"
    >
      Back to list
    </v-btn>

    <div
      v-if="status === 'loading'"
      class="d-flex justify-center py-10"
    >
      <v-progress-circular
        indeterminate
        color="primary"
      />
    </div>

    <v-alert
      v-else-if="status === 'error'"
      type="error"
    >
      {{ errorMessage }}
      <template #append>
        <v-btn
          variant="text"
          @click="load"
        >
          Retry
        </v-btn>
      </template>
    </v-alert>

    <v-card v-else-if="rocket">
      <v-img
        :src="rocket.imageUrl ?? undefined"
        height="300"
        cover
        class="bg-grey-darken-2"
      >
        <template
          v-if="!rocket.imageUrl"
          #default
        >
          <div class="d-flex align-center justify-center fill-height">
            <v-icon
              icon="mdi-rocket-launch-outline"
              size="64"
              color="grey-lighten-1"
            />
          </div>
        </template>
      </v-img>
      <v-card-title>{{ rocket.name }}</v-card-title>
      <v-card-text>
        <p class="mb-4">
          {{ rocket.description }}
        </p>
        <v-list density="compact">
          <v-list-item
            title="Cost per launch"
            :subtitle="rocket.costPerLaunch"
          />
          <v-list-item
            title="Country"
            :subtitle="rocket.country"
          />
          <v-list-item
            title="First flight"
            :subtitle="rocket.firstFlight"
          />
        </v-list>
      </v-card-text>
    </v-card>
  </v-container>
</template>