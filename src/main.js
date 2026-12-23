import Alpine from 'alpinejs'
import ky from 'ky'
import './style.css'

Alpine.data('cleaningSite', () => ({
  menuOpen: false,
  serviceAreas: ['Delray Beach', 'Parkland', 'Broward County', 'Palm Beach County'],

  async init() {
    try {
      const data = await ky.get(`${import.meta.env.BASE_URL}service-areas.json`).json()
      this.serviceAreas = data.areas
    } catch {
      // Keep the useful static fallback when the page is opened without the full site.
    }
  },
}))

window.Alpine = Alpine
Alpine.start()
