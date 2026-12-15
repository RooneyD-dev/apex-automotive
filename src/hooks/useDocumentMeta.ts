import { useEffect } from 'react'

interface MetaOptions {
  title: string
  description: string
  image?: string
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

export function useDocumentMeta({ title, description, image }: MetaOptions) {
  useEffect(() => {
    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')

    if (image) {
      setMeta('property', 'og:image', image)
    }

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = window.location.href
    else {
      const link = document.createElement('link')
      link.rel = 'canonical'
      link.href = window.location.href
      document.head.appendChild(link)
    }
  }, [title, description, image])
}
