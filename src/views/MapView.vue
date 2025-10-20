<template>
  <div class="map-view-page">
    <!-- Map Component -->
    <div class="map-content">
      <MapboxMap />
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import MapboxMap from '@/components/MapboxMap.vue'
import MentalHealthResourcesService from '@/services/mentalHealthResourcesService'

export default {
  name: 'MapView',
  components: {
    MapboxMap
  },
  setup() {
    const statistics = ref({
      total: 0,
      emergency: 0,
      byCategory: {},
      averageRating: 0
    })

    const loadStatistics = () => {
      statistics.value = MentalHealthResourcesService.getStatistics()
    }

    onMounted(() => {
      loadStatistics()
    })

    return {
      statistics
    }
  }
}
</script>

<style scoped>
.map-view-page {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.map-content {
  height: 100vh;
  position: relative;
}

/* Responsive design */
@media (max-width: 768px) {
  .map-content {
    height: 100vh;
  }
}
</style>