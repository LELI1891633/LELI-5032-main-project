<template>
  <form @submit.prevent="handleSubmit">
    <div class="row">
      <div class="col-md-6 mb-3">
        <label class="form-label">Date</label>
        <input 
          type="date" 
          class="form-control" 
          v-model="formData.date" 
          required
        />
      </div>
      <div class="col-md-6 mb-3">
        <label class="form-label">Mood (1-10)</label>
        <input 
          type="number" 
          class="form-control" 
          v-model="formData.mood" 
          min="1" 
          max="10" 
          required
        />
      </div>
    </div>
    
    <div class="row">
      <div class="col-md-6 mb-3">
        <label class="form-label">Sleep (hours)</label>
        <input 
          type="number" 
          class="form-control" 
          v-model="formData.sleep" 
          min="0" 
          max="24" 
          step="0.5"
          required
        />
      </div>
      <div class="col-md-6 mb-3">
        <label class="form-label">Energy (1-10)</label>
        <input 
          type="number" 
          class="form-control" 
          v-model="formData.energy" 
          min="1" 
          max="10" 
          required
        />
      </div>
    </div>
    
    <div class="row">
      <div class="col-md-6 mb-3">
        <label class="form-label">Stress (1-10)</label>
        <input 
          type="number" 
          class="form-control" 
          v-model="formData.stress" 
          min="1" 
          max="10" 
          required
        />
      </div>
      <div class="col-md-6 mb-3">
        <label class="form-label">Note</label>
        <input 
          type="text" 
          class="form-control" 
          v-model="formData.note" 
          placeholder="How are you feeling today?"
        />
      </div>
    </div>
    
    <div class="d-flex justify-content-end gap-2">
      <button type="button" class="btn btn-secondary" @click="$emit('cancel')">
        Cancel
      </button>
      <button type="submit" class="btn btn-primary">
        Save Check-in
      </button>
    </div>
  </form>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {
  name: 'MoodCheckinForm',
  emits: ['save', 'cancel'],
  setup(props, { emit }) {
    const formData = ref({
      date: '',
      mood: 5,
      sleep: 8,
      energy: 5,
      stress: 5,
      note: ''
    })

    onMounted(() => {
      // Set default date to today
      formData.value.date = new Date().toISOString().split('T')[0]
    })

    const handleSubmit = () => {
      emit('save', { ...formData.value })
    }

    return {
      formData,
      handleSubmit
    }
  }
}
</script>
