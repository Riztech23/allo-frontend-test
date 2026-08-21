<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useRocketStore } from '@/stores/rockets'
import type { Rocket } from '@/types/rocket'

const store = useRocketStore()
const router = useRouter()
const showAddDialog = ref(false)

const newRocket = ref({
  name: '',
  description: '',
  country: '',
  costPerLaunch: '',
  firstFlight: '',
  imageUrl: '',
})

onMounted(() => {
  store.loadRockets()
})

function goToDetail(id: string) {
  router.push(`/rockets/${id}`)
}

function submitNewRocket() {
  const rocket: Rocket = {
    id: `custom-${Date.now()}`,
    name: newRocket.value.name || 'Unnamed Rocket',
    description: newRocket.value.description || 'No description available.',
    imageUrl: newRocket.value.imageUrl || null,
    costPerLaunch: newRocket.value.costPerLaunch || '—',
    country: newRocket.value.country || '—',
    firstFlight: newRocket.value.firstFlight || '—',
  }
  store.addRocket(rocket)
  showAddDialog.value = false
  newRocket.value = { name: '', description: '', country: '', costPerLaunch: '', firstFlight: '', imageUrl: '' }
}
</script>

<template>
  <v-container>
    <div class="d-flex justify-space-between align-center mb-4">
      <h1 class="text-h5">
        Rocket List
      </h1>
      <v-btn
        color="primary"
        @click="showAddDialog = true"
      >
        + Add Rocket
      </v-btn>
    </div>

    <v-text-field
      v-model="store.search"
      label="Filter rockets..."
      prepend-inner-icon="mdi-magnify"
      clearable
      class="mb-4"
    />

    <div
      v-if="store.status === 'loading'"
      class="d-flex justify-center py-10"
    >
      <v-progress-circular
        indeterminate
        color="primary"
      />
    </div>

    <v-alert
      v-else-if="store.status === 'error'"
      type="error"
      class="mb-4"
    >
      {{ store.errorMessage }}
      <template #append>
        <v-btn
          variant="text"
          @click="store.loadRockets()"
        >
          Retry
        </v-btn>
      </template>
    </v-alert>

    <v-row v-else>
      <v-col
        v-for="rocket in store.filteredRockets"
        :key="rocket.id"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card @click="goToDetail(rocket.id)">
          <v-img
            :src="rocket.imageUrl ?? undefined"
            height="180"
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
                  size="48"
                  color="grey"
                />
              </div>
            </template>
          </v-img>
          <v-card-title>{{ rocket.name }}</v-card-title>
          <v-card-text class="text-truncate">
            {{ rocket.description }}
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-dialog
      v-model="showAddDialog"
      max-width="480"
    >
      <v-card>
        <v-card-title>Add New Rocket</v-card-title>
        <v-card-text>
          <v-text-field
            v-model="newRocket.name"
            label="Name"
          />
          <v-textarea
            v-model="newRocket.description"
            label="Description"
          />
          <v-text-field
            v-model="newRocket.imageUrl"
            label="Image URL (optional)"
          />
          <v-text-field
            v-model="newRocket.country"
            label="Country"
          />
          <v-text-field
            v-model="newRocket.costPerLaunch"
            label="Cost per launch"
          />
          <v-text-field
            v-model="newRocket.firstFlight"
            label="First flight (YYYY-MM-DD)"
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showAddDialog = false">
            Cancel
          </v-btn>
          <v-btn
            color="primary"
            @click="submitNewRocket"
          >
            Save
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>