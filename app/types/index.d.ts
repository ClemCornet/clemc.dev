import type { BlogCollectionItem } from '@nuxt/content'

export type BlogPost = BlogCollectionItem

export type Categories = BlogPost['label'][number]

export interface BlogCategories {
  categories: Array<Categories>
}
