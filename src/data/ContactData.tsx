import { Mail, MapPin } from 'lucide-react';

export const contactData = {
  business: {
    badge: "📬 Get in Touch",
    titlePrefix: "Ready to ",
    titleHighlight: "Scale?",
    description: "Whether you have a groundbreaking idea or need to modernize your existing platform, we are ready to build.",
    emailLabel: "Email Us",
    locationLabel: "HQ Location",
    locationValue: "Agra, Uttar Pradesh, India",
    emailValue: "deployshubh@gmail.com",
    btnText: "Send Message",
    successTitle: "Message Sent!",
    successDesc: "We'll analyze your request and get back to you shortly.",
    iconMail: <Mail className="w-6 h-6" />,
    iconPin: <MapPin className="w-6 h-6" />
  },
  developer: {
    badge: "sudo open_connection",
    codeTitle: {
      const: "const",
      var: "partnership",
      val: "true"
    },
    description: "// Initializing handshake protocol. Awaiting payload for project scope definition.",
    emailLabel: "contact.email",
    locationLabel: "contact.location",
    locationValue: "\"Agra, IN\"",
    emailValue: "\"deployshubh@gmail.com\"",
    btnText: "await sendMessage()",
    successTitle: "Status: 200 OK",
    successDesc: "Payload delivered successfully. Awaiting ACK.",
    iconMail: <Mail className="w-6 h-6" />,
    iconPin: <MapPin className="w-6 h-6" />
  }
};