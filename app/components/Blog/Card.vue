<script setup lang="ts">
import type { BlogPost } from '~/types'

defineProps<{
  blogPost: Pick<BlogPost, 'path' | 'title' | 'description' | 'date'>
}>()
</script>

<template>
  <article>
    <ULink :to="blogPost.path">
      <h3 class="mb-1 text-lg font-semibold underline underline-offset-4">
        {{ blogPost.title }}
      </h3>
      <p class="mb-1 text-gray-600 dark:text-gray-200">
        {{ blogPost.description }}
      </p>
      <div class="flex items-center text-sm font-light text-gray-500 dark:text-gray-400">
        <UIcon
          class="mr-0.5 size-4"
          name="i-iconoir-clock"
        />
        <time :datetime="blogPost.date">{{ formatDate(blogPost.date) }}</time>
      </div>
    </ULink>
  </article>
</template>
