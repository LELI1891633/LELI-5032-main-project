<template>
  <div class="mapbox-container">
    <!-- Map Controls -->
    <div class="map-controls">
      <div class="row">
        <div class="col-md-8">
          <!-- Search Bar -->
          <div class="search-container">
            <div class="input-group">
              <input 
                type="text" 
                class="form-control" 
                placeholder="Search mental health resources..."
                v-model="searchQuery"
                @input="handleSearch"
              >
              <button class="btn btn-primary" @click="handleSearch">
                <i class="fas fa-search"></i>
              </button>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <!-- Category Filter -->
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
    <div class="row">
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
                  <button class="btn btn-sm btn-outline-success" @click.stop="callResource(resource)">
                    <i class="fas fa-phone me-1"></i>
                    Call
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

    <!-- Resource Detail Modal -->
    <div v-if="selectedResource" class="modal fade show d-block" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i :class="getCategoryIcon(selectedResource.category)" class="me-2"></i>
              {{ selectedResource.name }}
            </h5>
            <button type="button" class="btn-close" @click="closeResourceDetails"></button>
          </div>
          <div class="modal-body">
            <div class="row">
              <div class="col-md-8">
                <div class="resource-info">
                  <p><strong>Description:</strong> {{ selectedResource.description }}</p>
                  <p><strong>Address:</strong> {{ selectedResource.address }}</p>
                  <p><strong>Phone:</strong> 
                    <a :href="`tel:${selectedResource.phone}`" class="text-decoration-none">
                      {{ selectedResource.phone }}
                    </a>
                  </p>
                  <p><strong>Email:</strong> 
                    <a :href="`mailto:${selectedResource.email}`" class="text-decoration-none">
                      {{ selectedResource.email }}
                    </a>
                  </p>
                  <p><strong>Website:</strong> 
                    <a :href="selectedResource.website" target="_blank" class="text-decoration-none">
                      {{ selectedResource.website }}
                    </a>
                  </p>
                  <p><strong>Hours:</strong> {{ selectedResource.hours }}</p>
                  
                  <div class="services-section">
                    <h6>Services Offered:</h6>
                    <div class="services-list">
                      <span 
                        v-for="service in selectedResource.services" 
                        :key="service"
                        class="badge bg-primary me-2 mb-2"
                      >
                        {{ service }}
                      </span>
                    </div>
                  </div>
                  
                  <div class="languages-section">
                    <h6>Languages:</h6>
                    <div class="languages-list">
                      <span 
                        v-for="language in selectedResource.languages" 
                        :key="language"
                        class="badge bg-success me-2 mb-2"
                      >
                        {{ language }}
                      </span>
                    </div>
                  </div>
                  
                  <div class="insurance-section">
                    <h6>Insurance Accepted:</h6>
                    <div class="insurance-list">
                      <span 
                        v-for="insurance in selectedResource.insurance" 
                        :key="insurance"
                        class="badge bg-info me-2 mb-2"
                      >
                        {{ insurance }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-md-4">
                <div class="resource-actions">
                  <button class="btn btn-primary w-100 mb-3" @click="getDirections(selectedResource)">
                    <i class="fas fa-route me-2"></i>
                    Get Directions
                  </button>
                  <button class="btn btn-success w-100 mb-3" @click="callResource(selectedResource)">
                    <i class="fas fa-phone me-2"></i>
                    Call Now
                  </button>
                  <button class="btn btn-info w-100 mb-3" @click="visitWebsite(selectedResource)">
                    <i class="fas fa-external-link-alt me-2"></i>
                    Visit Website
                  </button>
                  <button class="btn btn-warning w-100 mb-3" @click="shareResource(selectedResource)">
                    <i class="fas fa-share me-2"></i>
                    Share
                  </button>
                </div>
                
                <div class="rating-section">
                  <h6>Rating</h6>
                  <div class="rating-display">
                    <div class="stars">
                      <i 
                        v-for="star in 5" 
                        :key="star"
                        class="fas fa-star"
                        :class="star <= selectedResource.rating ? 'text-warning' : 'text-muted'"
                      ></i>
                    </div>
                    <span class="rating-text">{{ selectedResource.rating }}/5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="selectedResource" class="modal-backdrop fade show"></div>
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
    const searchQuery = ref('')
    const selectedCategory = ref('all')
    const selectedResource = ref(null)
    const showEmergencyOnly = ref(false)
    const resources = ref(MentalHealthResourcesService.getAllResources())
    const categories = ref(MentalHealthResourcesService.getCategories())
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
        const query = searchQuery.value.toLowerCase()
        filtered = filtered.filter(resource => 
          resource.name.toLowerCase().includes(query) ||
          resource.services.some(service => service.toLowerCase().includes(query)) ||
          resource.description.toLowerCase().includes(query)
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

        // Add geocoder for search functionality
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

    // Search functionality
    const handleSearch = () => {
      if (searchQuery.value.trim()) {
        // Use Mapbox Geocoding API for place search
        const query = searchQuery.value.trim()
        
        fetch(`https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?access_token=${mapboxgl.accessToken}&types=poi,place&limit=10`)
          .then(response => response.json())
          .then(data => {
            console.log('Search results:', data.features)
            // Handle search results - you can add markers for found places
            if (data.features.length > 0) {
              const firstResult = data.features[0]
              map.value.flyTo({
                center: firstResult.center,
                zoom: 15
              })
            }
          })
          .catch(error => {
            console.error('Search error:', error)
          })
      }
    }

    // Filter by category
    const filterByCategory = () => {
      addResourceMarkers()
    }

    // Select resource
    const selectResource = (resource) => {
      selectedResource.value = resource
      map.value.flyTo({
        center: resource.coordinates,
        zoom: 15
      })
    }

    // Close resource details
    const closeResourceDetails = () => {
      selectedResource.value = null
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

    // Call resource
    const callResource = (resource) => {
      window.open(`tel:${resource.phone}`)
    }

    // Visit website
    const visitWebsite = (resource) => {
      window.open(resource.website, '_blank')
    }

    // Share resource
    const shareResource = (resource) => {
      if (navigator.share) {
        navigator.share({
          title: resource.name,
          text: resource.description,
          url: window.location.href
        })
      } else {
        // Fallback to copying to clipboard
        navigator.clipboard.writeText(`${resource.name} - ${resource.description}`)
        alert('Resource information copied to clipboard!')
      }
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
      searchQuery,
      selectedCategory,
      selectedResource,
      showEmergencyOnly,
      resources,
      categories,
      filteredResources,
      handleSearch,
      filterByCategory,
      selectResource,
      closeResourceDetails,
      getDirections,
      clearRoute,
      centerOnUserLocation,
      toggleEmergencyOnly,
      getCategoryIcon,
      callResource,
      visitWebsite,
      shareResource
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
  padding: 20px;
  border-bottom: 1px solid #dee2e6;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.search-container {
  margin-bottom: 15px;
}

.results-panel {
  height: calc(100vh - 200px);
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
  height: calc(100vh - 450px);
  min-height: 300px;
  max-height: 500px;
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

.resource-info {
  margin-bottom: 20px;
}

.services-section,
.languages-section,
.insurance-section {
  margin-top: 20px;
}

.services-list,
.languages-list,
.insurance-list {
  margin-top: 10px;
}

.rating-section {
  margin-top: 20px;
}

.rating-display {
  display: flex;
  align-items: center;
  gap: 10px;
}

.stars {
  display: flex;
  gap: 2px;
}

.rating-text {
  font-weight: 600;
  color: #6c757d;
}

.resource-actions {
  margin-bottom: 20px;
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
