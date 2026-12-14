import { BUSINESS } from '../config/business.js'

const isConfigured = () => /^\d{10,15}$/.test(BUSINESS.whatsappNumber)

export function getWhatsAppUrl(message) {
  if (!isConfigured()) return `https://wa.me/?text=${encodeURIComponent(message)}`
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const whatsappMessages = {
  general: () => `Hello ${BUSINESS.name}! I would like to know more about your plants and gardening services.`,
  product: (name) => `Hello ${BUSINESS.name}! I am interested in ${name}. Please share availability, plant details and delivery information.`,
  category: (name) => `Hello ${BUSINESS.name}! I would like to explore your ${name} collection. Please share available varieties and delivery information.`,
  service: (name) => `Hello ${BUSINESS.name}! I am interested in your ${name}. Please share the details.`,
}
