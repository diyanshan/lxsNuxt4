interface PageSeoOptions {
  title: string
  description?: string
  keywords?: string
}

export function usePageSeo(options: PageSeoOptions) {
  useSeoMeta({
    title: options.title,
    description: options.description,
    keywords: options.keywords,
    ogTitle: options.title,
    ogDescription: options.description,
  })
}
