<template>
  <div class="map-view-page">
    <!-- Header -->
    <div class="page-header">
      <div class="container-fluid">
        <div class="row align-items-center">
          <div class="col-12 text-center">
            <h1 class="page-title">
              <i class="fas fa-map-marked-alt me-2"></i>
              Mental Health Resources Map
            </h1>
            <p class="page-subtitle">
              Find mental health resources near you
            </p>
          </div>
        </div>
      </div>
    </div>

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

.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px 0;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.page-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  margin-bottom: 0;
}

.map-content {
  height: calc(100vh - 200px);
  min-height: 500px;
  position: relative;
}

/* Responsive design */
@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }
  
  .page-subtitle {
    font-size: 1rem;
  }
  
  .map-content {
    height: calc(100vh - 180px);
    min-height: 400px;
  }
}

@media (max-width: 576px) {
  .page-header {
    padding: 30px 0;
  }
  
  .page-title {
    font-size: 1.8rem;
  }
  
  .page-subtitle {
    font-size: 0.9rem;
  }
  
  .map-content {
    height: calc(100vh - 160px);
    min-height: 300px;
  }
}
</style>
