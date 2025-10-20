<template>
  <div class="support-email-page">
    <div class="container-fluid">
      <!-- Page Header -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="page-header">
            <h1 class="page-title">
              <i class="fas fa-heart me-2"></i>
              Mental Health Support Center
            </h1>
            <p class="page-subtitle">
              Send support emails, share mental health resources, and care for those around you
            </p>
          </div>
        </div>
      </div>

      <!-- Support Email Composer Component -->
      <SupportEmailComposer />
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import SupportEmailComposer from '@/components/SupportEmailComposer.vue'

export default defineComponent({
  name: 'SupportEmailPage',
  components: {
    SupportEmailComposer
  }
})
</script>

<style scoped>
.support-email-page {
  min-height: 100vh;
  background: #f8f9fa;
}

.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.page-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  margin-bottom: 0;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }
  
  .page-subtitle {
    font-size: 1rem;
  }
  
  .page-header {
    padding: 1.5rem;
  }
}
</style>
