<template>
  <div class="mapbox-container">
    <!-- Top Controls: Search + Category Filter -->
    <div class="map-controls">
      <div class="row g-2 align-items-center">
        <div class="col-md-8">
          <div class="search-container">
            <div class="input-group">
              <input 
                type="text" 
                class="form-control" 
                placeholder="Search mental health resources..."
                v-model="searchQuery"
                @keyup.enter="handleSearch"
              >
              <button class="btn btn-primary" @click="handleSearch">
                <i class="fas fa-search"></i>
              </button>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <select class="form-select" v-model="selectedCategory" @change="filterByCategory">
            <option value="all">All Categories</option>
            <option v-for="category in categories" :key="category.id" :value="category.id">
              {{ category.name }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <!-- Map and Results -->
    <div class="row h-100">
      <!-- Search Results -->
      <div class="col-md-4">
        <div class="results-panel">
          <div class="results-header">
            <h5>
              <i class="fas fa-list me-2"></i>
              Search Results
              <span class="badge bg-primary ms-2">{{ filteredResources.length }}</span>
            </h5>
          </div>
          
          <div class="results-list">
            <div v-if="filteredResources.length === 0" class="no-results">
              <i class="fas fa-search fa-2x text-muted mb-3"></i>
              <p class="text-muted">No resources found. Try adjusting your search or filters.</p>
            </div>
            
            <div 
              v-for="resource in filteredResources" 
              :key="resource.id"
              class="result-item"
              :class="{ active: selectedResource?.id === resource.id }"
              @click="selectResource(resource)"
            >
              <div class="result-content">
                <div class="result-header">
                  <h6 class="result-title">
                    <i :class="getCategoryIcon(resource.category)" class="me-2"></i>
                    {{ resource.name }}
                  </h6>
                  <div class="result-rating">
                    <i class="fas fa-star text-warning"></i>
                    {{ resource.rating }}
                  </div>
                </div>
                
                <p class="result-description">{{ resource.description }}</p>
                
                <div class="result-details">
                  <div class="detail-item">
                    <i class="fas fa-map-marker-alt text-danger me-1"></i>
                    <span>{{ resource.address }}</span>
                  </div>
                  <div class="detail-item">
                    <i class="fas fa-phone text-success me-1"></i>
                    <span>{{ resource.phone }}</span>
                  </div>
                  <div class="detail-item">
                    <i class="fas fa-clock text-info me-1"></i>
                    <span>{{ resource.hours }}</span>
                  </div>
                </div>
                
                <div class="result-actions">
                  <button class="btn btn-sm btn-outline-primary" @click.stop="getDirections(resource)">
                    <i class="fas fa-route me-1"></i>
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Map -->
      <div class="col-md-8">
        <div class="map-wrapper">
          <div id="mapbox-map" class="map"></div>
          
          <!-- Map Controls -->
          <div class="map-overlay-controls">
            <button class="btn btn-light btn-sm" @click="centerOnUserLocation" :disabled="!userLocation">
              <i class="fas fa-crosshairs me-1"></i>
              My Location
            </button>
            <button class="btn btn-light btn-sm" @click="toggleEmergencyOnly">
              <i class="fas fa-exclamation-triangle me-1"></i>
              {{ showEmergencyOnly ? 'Show All' : 'Emergency Only' }}
            </button>
            <button class="btn btn-light btn-sm" @click="clearRoute">
              <i class="fas fa-times me-1"></i>
              Clear Route
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import mapboxgl from 'mapbox-gl'
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder'
import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css'
import 'mapbox-gl/dist/mapbox-gl.css'
import MentalHealthResourcesService from '@/services/mentalHealthResourcesService'

export default {
  name: 'MapboxMap',
  setup() {
    const map = ref(null)
    const markers = ref([])
    const userLocation = ref(null)
    const selectedResource = ref(null)
    const showEmergencyOnly = ref(false)
    const resources = ref(MentalHealthResourcesService.getAllResources())
    const categories = ref(MentalHealthResourcesService.getCategories())
    const searchQuery = ref('')
    const selectedCategory = ref('all')
    const geocoder = ref(null)
    const routeSource = ref(null)

    // Computed properties
    const filteredResources = computed(() => {
      let filtered = resources.value

      // Filter by category
      if (selectedCategory.value !== 'all') {
        filtered = filtered.filter(resource => resource.category === selectedCategory.value)
      }

      // Filter by emergency only
      if (showEmergencyOnly.value) {
        filtered = filtered.filter(resource => resource.isEmergency)
      }

      // Filter by search query
      if (searchQuery.value.trim()) {
        const q = searchQuery.value.toLowerCase().trim()
        filtered = filtered.filter(r =>
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          (r.services && r.services.some(s => s.toLowerCase().includes(q)))
        )
      }

      return filtered
    })

    // Initialize map
    const initMap = () => {
      console.log('Initializing Mapbox map...')
      
      // Set Mapbox access token
      mapboxgl.accessToken = 'pk.eyJ1IjoiMTcyNjk1MyIsImEiOiJjbWd4a3N6MDAwNWJuMmpxNDJ1bmp6bWczIn0.IJX2Xfbav4a0tIDUzcvJzA'
      
      // Default center (Melbourne, Australia)
      const defaultCenter = [144.9631, -37.8136]
      
      try {
        map.value = new mapboxgl.Map({
          container: 'mapbox-map',
          style: 'mapbox://styles/mapbox/streets-v12',
          center: defaultCenter,
          zoom: 12
        })

        console.log('Mapbox map created successfully:', map.value)

        // Add navigation controls
        map.value.addControl(new mapboxgl.NavigationControl(), 'top-right')

        // Add geocoder for place search (map-side)
        geocoder.value = new MapboxGeocoder({
          accessToken: mapboxgl.accessToken,
          mapboxgl: mapboxgl,
          placeholder: 'Search for places...',
          countries: 'us',
          types: 'poi,place,locality,neighborhood,address'
        })

        map.value.addControl(geocoder.value, 'top-left')

        // Handle geocoder results
        geocoder.value.on('result', (e) => {
          console.log('Geocoder result:', e.result)
          // You can add custom logic here to handle search results
        })

        // Wait for map to load before adding markers
        map.value.on('load', () => {
          console.log('Map loaded, adding markers...')
          // Add markers for all resources
          addResourceMarkers()
          
          // Get user location
          getUserLocation()
          
          console.log('Mapbox initialization completed')
        })
      } catch (error) {
        console.error('Error initializing Mapbox map:', error)
      }
    }

    // Add markers for resources
    const addResourceMarkers = () => {
      if (!map.value) {
        console.log('Map not ready, skipping marker addition')
        return
      }

      console.log('Adding markers for', resources.value.length, 'resources')
      
      // Clear existing markers
      markers.value.forEach(marker => marker.remove())
      markers.value = []

      const resourcesToShow = showEmergencyOnly.value 
        ? resources.value.filter(r => r.isEmergency)
        : resources.value

      console.log('Showing', resourcesToShow.length, 'resources')

      resourcesToShow.forEach((resource, index) => {
        console.log(`Adding marker ${index + 1}:`, resource.name, 'at', resource.coordinates)
        
        const el = document.createElement('div')
        el.className = 'marker'
        el.style.width = '30px'
        el.style.height = '30px'
        el.style.borderRadius = '50%'
        el.style.border = '3px solid white'
        el.style.cursor = 'pointer'
        el.style.backgroundColor = getMarkerColor(resource)
        el.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)'

        const popup = new mapboxgl.Popup({ offset: 25 })
          .setHTML(createPopupContent(resource))

        const marker = new mapboxgl.Marker(el)
          .setLngLat(resource.coordinates)
          .setPopup(popup)
          .addTo(map.value)

        marker.getElement().addEventListener('click', () => {
          selectResource(resource)
        })

        markers.value.push(marker)
      })
      
      console.log('Successfully added', markers.value.length, 'markers')
    }

    // Get marker color based on resource type
    const getMarkerColor = (resource) => {
      const iconColors = {
        counseling: '#007bff',
        crisis: '#dc3545',
        support: '#28a745',
        wellness: '#ffc107',
        online: '#6f42c1'
      }
      
      return iconColors[resource.category] || '#007bff'
    }

    // Create popup content
    const createPopupContent = (resource) => {
      return `
        <div class="popup-content">
          <h6>${resource.name}</h6>
          <p>${resource.description}</p>
          <p><strong>Phone:</strong> ${resource.phone}</p>
          <p><strong>Address:</strong> ${resource.address}</p>
          <div class="popup-actions">
            <button class="btn btn-sm btn-primary" onclick="window.getDirectionsFromPopup('${resource.id}')">
              Get Directions
            </button>
          </div>
        </div>
      `
    }

    // Select resource
    const selectResource = (resource) => {
      selectedResource.value = resource
      map.value.flyTo({
        center: resource.coordinates,
        zoom: 15
      })
    }

    // Handle top search bar
    const handleSearch = () => {
      // No external call needed; computed will react on searchQuery
      // Optionally fly to first match
      const first = filteredResources.value[0]
      if (first) {
        selectResource(first)
      }
    }

    // Handle category change
    const filterByCategory = () => {
      addResourceMarkers()
      const first = filteredResources.value[0]
      if (first) {
        selectResource(first)
      }
    }

    // Get directions using Mapbox Directions API
    const getDirections = (resource) => {
      if (!userLocation.value) {
        alert('Please enable location access to get directions')
        return
      }

      const start = userLocation.value
      const end = resource.coordinates

      fetch(`https://api.mapbox.com/directions/v5/mapbox/driving/${start[0]},${start[1]};${end[0]},${end[1]}?geometries=geojson&access_token=${mapboxgl.accessToken}`)
        .then(response => response.json())
        .then(data => {
          if (data.routes && data.routes.length > 0) {
            const route = data.routes[0]
            
            // Add route to map
            if (map.value.getSource('route')) {
              map.value.removeLayer('route')
              map.value.removeSource('route')
            }

            map.value.addSource('route', {
              type: 'geojson',
              data: {
                type: 'Feature',
                properties: {},
                geometry: route.geometry
              }
            })

            map.value.addLayer({
              id: 'route',
              type: 'line',
              source: 'route',
              layout: {
                'line-join': 'round',
                'line-cap': 'round'
              },
              paint: {
                'line-color': '#3b82f6',
                'line-width': 4
              }
            })

            // Add start and end markers
            new mapboxgl.Marker({ color: '#10b981' })
              .setLngLat(start)
              .addTo(map.value)

            new mapboxgl.Marker({ color: '#ef4444' })
              .setLngLat(end)
              .addTo(map.value)

            console.log('Route added to map')
          }
        })
        .catch(error => {
          console.error('Directions error:', error)
        })
    }

    // Clear route
    const clearRoute = () => {
      if (map.value.getSource('route')) {
        map.value.removeLayer('route')
        map.value.removeSource('route')
      }
    }

    // Get user location
    const getUserLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            userLocation.value = [position.coords.longitude, position.coords.latitude]
            console.log('User location:', userLocation.value)
          },
          (error) => {
            console.error('Geolocation error:', error)
          }
        )
      }
    }

    // Center on user location
    const centerOnUserLocation = () => {
      if (userLocation.value) {
        map.value.flyTo({
          center: userLocation.value,
          zoom: 15
        })
      }
    }

    // Toggle emergency only
    const toggleEmergencyOnly = () => {
      showEmergencyOnly.value = !showEmergencyOnly.value
      addResourceMarkers()
    }

    // Get category icon
    const getCategoryIcon = (category) => {
      const icons = {
        counseling: 'fas fa-user-md',
        crisis: 'fas fa-exclamation-triangle',
        support: 'fas fa-hands-helping',
        wellness: 'fas fa-heart'
      }
      return icons[category] || 'fas fa-map-marker-alt'
    }

    // Watch for changes
    watch(showEmergencyOnly, addResourceMarkers)
    watch(selectedCategory, addResourceMarkers)

    // Lifecycle
    onMounted(() => {
      initMap()
    })

    onUnmounted(() => {
      if (map.value) {
        map.value.remove()
      }
    })

    return {
      map,
      markers,
      userLocation,
      selectedResource,
      showEmergencyOnly,
      resources,
      categories,
      searchQuery,
      selectedCategory,
      filteredResources,
      selectResource,
      handleSearch,
      filterByCategory,
      getDirections,
      clearRoute,
      centerOnUserLocation,
      toggleEmergencyOnly,
      getCategoryIcon
    }
  }
}
</script>

<style scoped>
.mapbox-container {
  height: 100vh;
  background-color: #f8f9fa;
}

.map-controls {
  background: white;
  padding: 12px 16px;
  border-bottom: 1px solid #dee2e6;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.results-panel {
  height: 100vh;
  background: white;
  border-right: 1px solid #dee2e6;
  overflow-y: auto;
}

.results-header {
  padding: 20px;
  border-bottom: 1px solid #dee2e6;
  background: #f8f9fa;
}

.results-list {
  padding: 0;
}

.no-results {
  padding: 40px 20px;
  text-align: center;
}

.result-item {
  padding: 20px;
  border-bottom: 1px solid #dee2e6;
  cursor: pointer;
  transition: background-color 0.2s;
}

.result-item:hover {
  background-color: #f8f9fa;
}

.result-item.active {
  background-color: #e3f2fd;
  border-left: 4px solid #2196f3;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.result-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.result-rating {
  font-size: 14px;
  color: #6c757d;
}

.result-description {
  font-size: 14px;
  color: #6c757d;
  margin-bottom: 15px;
}

.result-details {
  margin-bottom: 15px;
}

.detail-item {
  font-size: 13px;
  margin-bottom: 5px;
  color: #6c757d;
}

.result-actions {
  display: flex;
  gap: 10px;
}

.map-wrapper {
  height: 100vh;
  position: relative;
}

.map {
  height: 100%;
  width: 100%;
}

.map-overlay-controls {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.map-overlay-controls .btn {
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

.popup-content {
  min-width: 200px;
}

.popup-content h6 {
  margin-bottom: 10px;
  font-weight: 600;
}

.popup-content p {
  margin-bottom: 8px;
  font-size: 14px;
}

.popup-actions {
  margin-top: 10px;
}

/* Responsive design */
@media (max-width: 768px) {
  .mapbox-container {
    height: auto;
  }
  
  .results-panel {
    height: 300px;
    border-right: none;
    border-bottom: 1px solid #dee2e6;
  }
  
  .map-wrapper {
    height: 400px;
  }
}
</style>