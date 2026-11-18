// The defaults reproduce the supplied Figma content. Set real details before launch.
export const siteConfig = {
  contactEndpoint:
    import.meta.env.VITE_CONTACT_ENDPOINT ||
    'https://script.google.com/macros/s/AKfycbySOnEBZByjXdSeumpto8ez3FvRwI7EU3LpVRf49EaitsjDtQCfEfBhXsIUexVyKvxj/exec',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'infitnity.kp@gmail.com',
  phone: import.meta.env.VITE_CONTACT_PHONE || '+91 96738 90381',
  address:
    import.meta.env.VITE_CONTACT_ADDRESS ||
    '101, Marvel Alaina, Suyojana Society, Meera Nagar, Lane 8, Koregaon Park, Pune - 411001',
  instagram:
    import.meta.env.VITE_INSTAGRAM_URL ||
    'https://www.instagram.com/infitnity.pune?fqnt=MTFsY3VtdjY2b3QyZA==',
  privacy: import.meta.env.VITE_PRIVACY_URL || '',
  terms: import.meta.env.VITE_TERMS_URL || '',
  videos: [
    import.meta.env.VITE_ELENA_VIDEO_URL ||
      'https://example.com/videos/elena-rossi.mp4',
    import.meta.env.VITE_KEVIN_VIDEO_URL ||
      'https://example.com/videos/kevin-sterling.mp4',
    import.meta.env.VITE_SRUTHI_VIDEO_URL ||
      'https://example.com/videos/sruthi.mp4',
  ],
}

export function isPlaceholderUrl(url) {
  return !url || /^https?:\/\/(www\.)?example\.com(?:\/|$)/i.test(url)
}
