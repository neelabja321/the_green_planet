import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl, whatsappMessages } from '../utils/whatsapp'

export default function WhatsAppLink({ message, type = 'general', value, children = 'WhatsApp us', className = 'button button--primary', icon = true, ariaLabel }) {
  const resolvedMessage = message || (whatsappMessages[type] ? whatsappMessages[type](value) : whatsappMessages.general())
  const accessibleLabel = ariaLabel || (typeof children === 'string' ? `${children} on WhatsApp (opens in a new tab)` : 'Open WhatsApp enquiry (opens in a new tab)')
  return (
    <a href={getWhatsAppUrl(resolvedMessage)} target="_blank" rel="noopener noreferrer" className={className} aria-label={accessibleLabel}>
      {icon && <MessageCircle size={18} aria-hidden="true" />}
      <span>{children}</span>
    </a>
  )
}