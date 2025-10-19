class AccessibilityService {
  constructor() {
    this.isKeyboardNavigation = false
    this.isHighContrast = false
    this.fontSize = 'normal'
    this.screenReaderMode = false
    this.focusVisible = false
    this.announcements = []
  }

  // Initialize accessibility features
  init() {
    this.setupKeyboardNavigation()
    this.setupFocusManagement()
    this.setupScreenReaderSupport()
    this.setupHighContrastMode()
    this.setupFontSizeControl()
    this.setupSkipLinks()
    this.setupARIALabels()
    this.setupColorContrast()
  }

  // Setup keyboard navigation
  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      // Detect keyboard navigation
      if (e.key === 'Tab') {
        this.isKeyboardNavigation = true
        document.body.classList.add('keyboard-navigation')
      }
    })

    document.addEventListener('mousedown', () => {
      this.isKeyboardNavigation = false
      document.body.classList.remove('keyboard-navigation')
    })

    // Handle escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.handleEscapeKey()
      }
    })
  }

  // Setup focus management
  setupFocusManagement() {
    // Focus visible indicators
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        this.focusVisible = true
        document.body.classList.add('focus-visible')
      }
    })

    document.addEventListener('mousedown', () => {
      this.focusVisible = false
      document.body.classList.remove('focus-visible')
    })

    // Trap focus in modals
    this.setupFocusTrap()
  }

  // Setup screen reader support
  setupScreenReaderSupport() {
    // Create live region for announcements
    const liveRegion = document.createElement('div')
    liveRegion.setAttribute('aria-live', 'polite')
    liveRegion.setAttribute('aria-atomic', 'true')
    liveRegion.className = 'sr-only'
    liveRegion.id = 'live-region'
    document.body.appendChild(liveRegion)

    // Setup skip links
    this.createSkipLinks()
  }

  // Setup high contrast mode
  setupHighContrastMode() {
    // Check for system preference
    if (window.matchMedia && window.matchMedia('(prefers-contrast: high)').matches) {
      this.enableHighContrast()
    }

    // Listen for system changes
    if (window.matchMedia) {
      window.matchMedia('(prefers-contrast: high)').addEventListener('change', (e) => {
        if (e.matches) {
          this.enableHighContrast()
        } else {
          this.disableHighContrast()
        }
      })
    }
  }

  // Setup font size control
  setupFontSizeControl() {
    // Check for system preference
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.enableReducedMotion()
    }
  }

  // Setup skip links
  setupSkipLinks() {
    const skipLinks = document.createElement('div')
    skipLinks.className = 'skip-links'
    skipLinks.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <a href="#navigation" class="skip-link">Skip to navigation</a>
      <a href="#footer" class="skip-link">Skip to footer</a>
    `
    document.body.insertBefore(skipLinks, document.body.firstChild)
  }

  // Setup ARIA labels
  setupARIALabels() {
    // Add ARIA labels to interactive elements
    this.addARIALabels()
  }

  // Setup color contrast
  setupColorContrast() {
    // Ensure minimum contrast ratios
    this.validateColorContrast()
  }

  // Create skip links
  createSkipLinks() {
    const skipLinks = document.querySelector('.skip-links')
    if (!skipLinks) {
      const skipLinksDiv = document.createElement('div')
      skipLinksDiv.className = 'skip-links'
      skipLinksDiv.innerHTML = `
        <a href="#main-content" class="skip-link">Skip to main content</a>
        <a href="#navigation" class="skip-link">Skip to navigation</a>
        <a href="#footer" class="skip-link">Skip to footer</a>
      `
      document.body.insertBefore(skipLinksDiv, document.body.firstChild)
    }
  }

  // Add ARIA labels to elements
  addARIALabels() {
    // Add labels to form inputs
    const inputs = document.querySelectorAll('input:not([aria-label]):not([aria-labelledby])')
    inputs.forEach(input => {
      const label = document.querySelector(`label[for="${input.id}"]`)
      if (label) {
        input.setAttribute('aria-labelledby', label.id || `label-${input.id}`)
        if (!label.id) {
          label.id = `label-${input.id}`
        }
      }
    })

    // Add labels to buttons
    const buttons = document.querySelectorAll('button:not([aria-label])')
    buttons.forEach(button => {
      if (!button.textContent.trim() && !button.querySelector('img')) {
        button.setAttribute('aria-label', 'Button')
      }
    })

    // Add labels to links
    const links = document.querySelectorAll('a:not([aria-label])')
    links.forEach(link => {
      if (!link.textContent.trim() && !link.querySelector('img')) {
        link.setAttribute('aria-label', 'Link')
      }
    })
  }

  // Validate color contrast
  validateColorContrast() {
    // This would typically use a color contrast checking library
    // For now, we'll ensure our CSS classes provide good contrast
    console.log('Color contrast validation would be implemented here')
  }

  // Setup focus trap
  setupFocusTrap() {
    // Focus trap for modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        const modal = document.querySelector('.modal.show')
        if (modal) {
          this.trapFocusInModal(modal, e)
        }
      }
    })
  }

  // Trap focus in modal
  trapFocusInModal(modal, event) {
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    if (event.shiftKey) {
      if (document.activeElement === firstElement) {
        lastElement.focus()
        event.preventDefault()
      }
    } else {
      if (document.activeElement === lastElement) {
        firstElement.focus()
        event.preventDefault()
      }
    }
  }

  // Handle escape key
  handleEscapeKey() {
    // Close modals
    const modals = document.querySelectorAll('.modal.show')
    modals.forEach(modal => {
      const closeButton = modal.querySelector('[data-bs-dismiss="modal"]')
      if (closeButton) {
        closeButton.click()
      }
    })

    // Close dropdowns
    const dropdowns = document.querySelectorAll('.dropdown-menu.show')
    dropdowns.forEach(dropdown => {
      const toggle = dropdown.previousElementSibling
      if (toggle) {
        toggle.click()
      }
    })
  }

  // Announce to screen readers
  announce(message, priority = 'polite') {
    const liveRegion = document.getElementById('live-region')
    if (liveRegion) {
      liveRegion.setAttribute('aria-live', priority)
      liveRegion.textContent = message
      
      // Clear after announcement
      setTimeout(() => {
        liveRegion.textContent = ''
      }, 1000)
    }
  }

  // Enable high contrast mode
  enableHighContrast() {
    this.isHighContrast = true
    document.body.classList.add('high-contrast')
    this.announce('High contrast mode enabled')
  }

  // Disable high contrast mode
  disableHighContrast() {
    this.isHighContrast = false
    document.body.classList.remove('high-contrast')
    this.announce('High contrast mode disabled')
  }

  // Toggle high contrast mode
  toggleHighContrast() {
    if (this.isHighContrast) {
      this.disableHighContrast()
    } else {
      this.enableHighContrast()
    }
  }

  // Set font size
  setFontSize(size) {
    this.fontSize = size
    document.body.className = document.body.className.replace(/font-size-\w+/g, '')
    document.body.classList.add(`font-size-${size}`)
    this.announce(`Font size set to ${size}`)
  }

  // Enable reduced motion
  enableReducedMotion() {
    document.body.classList.add('reduced-motion')
  }

  // Disable reduced motion
  disableReducedMotion() {
    document.body.classList.remove('reduced-motion')
  }

  // Toggle reduced motion
  toggleReducedMotion() {
    if (document.body.classList.contains('reduced-motion')) {
      this.disableReducedMotion()
    } else {
      this.enableReducedMotion()
    }
  }

  // Enable screen reader mode
  enableScreenReaderMode() {
    this.screenReaderMode = true
    document.body.classList.add('screen-reader-mode')
    this.announce('Screen reader mode enabled')
  }

  // Disable screen reader mode
  disableScreenReaderMode() {
    this.screenReaderMode = false
    document.body.classList.remove('screen-reader-mode')
    this.announce('Screen reader mode disabled')
  }

  // Toggle screen reader mode
  toggleScreenReaderMode() {
    if (this.screenReaderMode) {
      this.disableScreenReaderMode()
    } else {
      this.enableScreenReaderMode()
    }
  }

  // Get accessibility status
  getStatus() {
    return {
      keyboardNavigation: this.isKeyboardNavigation,
      highContrast: this.isHighContrast,
      fontSize: this.fontSize,
      screenReaderMode: this.screenReaderMode,
      focusVisible: this.focusVisible
    }
  }

  // Validate accessibility
  validateAccessibility() {
    const issues = []

    // Check for missing alt text
    const images = document.querySelectorAll('img:not([alt])')
    if (images.length > 0) {
      issues.push(`${images.length} images missing alt text`)
    }

    // Check for missing labels
    const inputs = document.querySelectorAll('input:not([aria-label]):not([aria-labelledby])')
    const unlabeledInputs = Array.from(inputs).filter(input => {
      const label = document.querySelector(`label[for="${input.id}"]`)
      return !label
    })
    if (unlabeledInputs.length > 0) {
      issues.push(`${unlabeledInputs.length} form inputs missing labels`)
    }

    // Check for missing headings
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6')
    if (headings.length === 0) {
      issues.push('No headings found on page')
    }

    // Check for missing main landmark
    const main = document.querySelector('main')
    if (!main) {
      issues.push('No main landmark found')
    }

    return issues
  }

  // Generate accessibility report
  generateReport() {
    const status = this.getStatus()
    const issues = this.validateAccessibility()
    
    return {
      status,
      issues,
      recommendations: this.getRecommendations(issues)
    }
  }

  // Get recommendations
  getRecommendations(issues) {
    const recommendations = []
    
    issues.forEach(issue => {
      if (issue.includes('images missing alt text')) {
        recommendations.push('Add descriptive alt text to all images')
      }
      if (issue.includes('form inputs missing labels')) {
        recommendations.push('Add labels to all form inputs')
      }
      if (issue.includes('No headings found')) {
        recommendations.push('Add proper heading structure')
      }
      if (issue.includes('No main landmark')) {
        recommendations.push('Add main landmark element')
      }
    })

    return recommendations
  }
}

export default new AccessibilityService()
