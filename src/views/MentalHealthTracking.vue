<template>
  <div class="mental-health-tracking">
    <div class="container-fluid">
      <!-- Header -->
      <div class="row mb-4">
        <div class="col-12">
          <h2 class="mb-1">Youth Mental Health & Wellbeing Tracking</h2>
          <p class="text-muted">Interactive data tables for mental health monitoring and support</p>
        </div>
      </div>

      <!-- Statistics Cards -->
      <div class="row mb-4">
        <div class="col-md-2">
          <div class="stat-card text-center">
            <h3 class="text-primary">{{ statistics.totalCheckins }}</h3>
            <p class="text-muted">Total Check-ins</p>
          </div>
        </div>
        <div class="col-md-2">
          <div class="stat-card text-center">
            <h3 class="text-success">{{ statistics.averageMood }}</h3>
            <p class="text-muted">Avg Mood</p>
          </div>
        </div>
        <div class="col-md-2">
          <div class="stat-card text-center">
            <h3 class="text-info">{{ statistics.totalActivities }}</h3>
            <p class="text-muted">Activities</p>
          </div>
        </div>
        <div class="col-md-2">
          <div class="stat-card text-center">
            <h3 class="text-warning">{{ statistics.resourcesAvailable }}</h3>
            <p class="text-muted">Resources</p>
          </div>
        </div>
        <div class="col-md-2">
          <div class="stat-card text-center">
            <h3 class="text-danger">{{ statistics.upcomingEvents }}</h3>
            <p class="text-muted">Events</p>
          </div>
        </div>
        <div class="col-md-2">
          <div class="stat-card text-center">
            <h3 class="text-secondary">{{ statistics.activeUsers }}</h3>
            <p class="text-muted">Active Users</p>
          </div>
        </div>
      </div>

      <!-- Table Type Selector -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">Select Data Table</h5>
              <div class="btn-group" role="group">
                <button 
                  v-for="table in tableTypes" 
                  :key="table.key"
                  class="btn"
                  :class="currentTableType === table.key ? 'btn-primary' : 'btn-outline-primary'"
                  @click="switchTableType(table.key)"
                >
                  <i :class="table.icon" class="me-1"></i>
                  {{ table.label }}
                </button>
              </div>
              <div class="mt-3">
                <button 
                  class="btn btn-success"
                  @click="showAddForm = !showAddForm"
                  v-if="currentTableType === 'mood_checkins'"
                >
                  <i class="fas fa-plus me-1"></i>
                  Add Mood Check-in
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Add New Entry Section -->
      <div class="row mb-4" v-if="showAddForm">
        <div class="col-12">
          <div class="card">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0">
                <i class="fas fa-plus-circle me-2"></i>
                Add New {{ currentTableType.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()) }}
              </h5>
            </div>
            <div class="card-body">
              <component :is="addFormComponent" @save="handleSave" @cancel="showAddForm = false" />
            </div>
          </div>
        </div>
      </div>

      <!-- Interactive Table -->
      <div class="row">
        <div class="col-12">
          <div class="card">
            <div class="card-header" :class="getTableHeaderClass(currentTableType)">
              <h5 class="mb-0 text-white">
                <i :class="getTableIcon(currentTableType)" class="me-2"></i>
                {{ getTableTitle(currentTableType) }}
              </h5>
            </div>
            <div class="card-body p-0">
              <DataTablesComponent
                :title="getTableTitle(currentTableType)"
                :data="currentData"
                :columns="currentColumns"
                :page-size="10"
                @export-success="handleExportSuccess"
                @export-error="handleExportError"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import DataTablesComponent from '@/components/DataTablesComponent.vue'
import MoodCheckinForm from '@/components/MoodCheckinForm.vue'
import MentalHealthDataService from '@/services/mentalHealthDataService'

export default {
  name: 'MentalHealthTracking',
  components: {
    DataTablesComponent,
    MoodCheckinForm
  },
  setup() {
    const currentTableType = ref('mood_checkins')
    const showAddForm = ref(false)
    const statistics = ref({})

    const tableTypes = [
      { key: 'mood_checkins', label: 'Mood Check-ins', icon: 'fas fa-heart' },
      { key: 'daily_activities', label: 'Daily Activities', icon: 'fas fa-calendar-day' },
      { key: 'helpful_resources', label: 'Helpful Resources', icon: 'fas fa-hands-helping' },
      { key: 'events', label: 'Events', icon: 'fas fa-calendar-alt' }
    ]

    const moodCheckinsColumns = [
      { data: 'id', title: 'ID' },
      { data: 'date', title: 'Date' },
      { data: 'mood', title: 'Mood (1-10)' },
      { data: 'sleep', title: 'Sleep (h)' },
      { data: 'energy', title: 'Energy (1-10)' },
      { data: 'stress', title: 'Stress (1-10)' },
      { data: 'note', title: 'Note' }
    ]

    const dailyActivitiesColumns = [
      { data: 'id', title: 'ID' },
      { data: 'date', title: 'Date' },
      { data: 'activity', title: 'Activity' },
      { data: 'category', title: 'Category' },
      { data: 'duration', title: 'Duration (min)' },
      { data: 'with_friends', title: 'With Friends' },
      { data: 'mood_impact', title: 'Mood Impact (1-10)' },
      { data: 'notes', title: 'Notes' }
    ]

    const helpfulResourcesColumns = [
      { data: 'id', title: 'ID' },
      { data: 'name', title: 'Name' },
      { data: 'type', title: 'Type' },
      { data: 'category', title: 'Category' },
      { data: 'contact', title: 'Contact' },
      { data: 'availability', title: 'Availability' },
      { data: 'rating', title: 'Rating (1-5)' },
      { data: 'description', title: 'Description' }
    ]

    const eventsColumns = [
      { data: 'id', title: 'ID' },
      { data: 'date', title: 'Date' },
      { data: 'title', title: 'Title' },
      { data: 'type', title: 'Type' },
      { data: 'location', title: 'Location' },
      { data: 'cost', title: 'Cost ($)' },
      { data: 'duration', title: 'Duration (min)' },
      { data: 'capacity', title: 'Capacity' },
      { data: 'description', title: 'Description' }
    ]

    const columnsMap = {
      mood_checkins: moodCheckinsColumns,
      daily_activities: dailyActivitiesColumns,
      helpful_resources: helpfulResourcesColumns,
      events: eventsColumns
    }

    const currentColumns = computed(() => {
      return columnsMap[currentTableType.value] || []
    })

    const addFormComponent = computed(() => {
      switch (currentTableType.value) {
        case 'mood_checkins':
          return 'MoodCheckinForm'
        default:
          return null
      }
    })

    const currentData = computed(() => {
      switch (currentTableType.value) {
        case 'mood_checkins':
          return MentalHealthDataService.generateMoodCheckins(30)
        case 'daily_activities':
          return MentalHealthDataService.generateDailyActivities(50)
        case 'helpful_resources':
          return MentalHealthDataService.generateHelpfulResources(20)
        case 'events':
          return MentalHealthDataService.generateEvents(15)
        default:
          return []
      }
    })

    const getTableTitle = (type) => {
      const titles = {
        mood_checkins: 'Mood Check-ins (Last 30 Days)',
        daily_activities: 'Daily Activities Tracking',
        helpful_resources: 'Helpful Mental Health Resources',
        events: 'Upcoming Mental Health Events'
      }
      return titles[type] || 'Data Table'
    }

    const getTableIcon = (type) => {
      const icons = {
        mood_checkins: 'fas fa-heart',
        daily_activities: 'fas fa-calendar-day',
        helpful_resources: 'fas fa-hands-helping',
        events: 'fas fa-calendar-alt'
      }
      return icons[type] || 'fas fa-table'
    }

    const getTableHeaderClass = (type) => {
      const classes = {
        mood_checkins: 'bg-danger',
        daily_activities: 'bg-success',
        helpful_resources: 'bg-info',
        events: 'bg-warning'
      }
      return classes[type] || 'bg-primary'
    }

    const switchTableType = (type) => {
      currentTableType.value = type
      showAddForm.value = false
    }

    const handleSave = (data) => {
      console.log('Saving data:', data)
      showAddForm.value = false
      // Here you would typically save to backend
    }

    const loadData = () => {
      statistics.value = MentalHealthDataService.generateStatistics()
    }

    const handleExportSuccess = (exportInfo) => {
      console.log('Export successful:', exportInfo)
      // You can add a toast notification here
    }

    const handleExportError = (exportInfo) => {
      console.error('Export failed:', exportInfo)
      // You can add an error notification here
    }

    onMounted(() => {
      loadData()
    })

    return {
      currentTableType,
      showAddForm,
      statistics,
      tableTypes,
      currentColumns,
      addFormComponent,
      currentData,
      getTableTitle,
      getTableIcon,
      getTableHeaderClass,
      switchTableType,
      handleSave,
      loadData,
      handleExportSuccess,
      handleExportError
    }
  }
}
</script>

<style scoped>
.mental-health-tracking {
  padding: 20px;
  background-color: #f8f9fa;
  min-height: 100vh;
}

.stat-card {
  padding: 15px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

.stat-card h3 {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 5px;
}

.card {
  border: none;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
}

.card-header {
  border-radius: 10px 10px 0 0 !important;
  border: none;
}

.btn-group .btn {
  border-radius: 6px;
  margin-right: 5px;
  margin-bottom: 5px;
}

.btn-primary {
  background-color: #667eea;
  border-color: #667eea;
}

.btn-primary:hover {
  background-color: #5a6fd8;
  border-color: #5a6fd8;
}

.btn-outline-primary {
  color: #667eea;
  border-color: #667eea;
}

.btn-outline-primary:hover {
  background-color: #667eea;
  border-color: #667eea;
}

.bg-danger {
  background-color: #dc3545 !important;
}

.bg-success {
  background-color: #28a745 !important;
}

.bg-info {
  background-color: #17a2b8 !important;
}

.bg-warning {
  background-color: #ffc107 !important;
  color: #212529 !important;
}

.text-primary { color: #667eea !important; }
.text-success { color: #28a745 !important; }
.text-info { color: #17a2b8 !important; }
.text-warning { color: #ffc107 !important; }
.text-danger { color: #dc3545 !important; }
.text-secondary { color: #6c757d !important; }
</style>
