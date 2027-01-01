import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: {
        include: 'blog/*.md',
        prefix: '/articles',
      },
      schema: z.object({
        date: z.string(),
        label: z.array(z.enum(['nuxt', 'typescript', 'css', 'lifestyle'])),
      }),
    }),
  },
})
