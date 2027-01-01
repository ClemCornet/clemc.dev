<script setup lang="ts">
const description = `Discover daily insights and lessons from my journey as a frontend developer, covering JavaScript, TypeScript, Vue.js, Nuxt.js, and more.`
useSeoMeta({
  title: 'Articles',
  ogTitle: 'Clement Cornet - Frontend Developer',
  description,
})

const { data: posts } = await useAsyncData('blog-list', () =>
  queryCollection('blog')
    .select('path', 'title', 'description', 'date')
    .order('date', 'DESC')
    .all(),
)
</script>

<template>
  <main class="flex flex-col gap-8 my-8">
    <div class="flex flex-col gap-2">
      <h1 class="text-4xl text-primary font-serif tracking-tight">
        Today I learned.
      </h1>
      <p class="text-light text-sm">
        Discover daily insights and lessons from my journey as a frontend developer, covering JavaScript, TypeScript, Vue.js, Nuxt.js, and more. 🎢
      </p>
    </div>
    <div class="flex flex-col gap-6">
      <BlogCard
        v-for="post in posts"
        :key="post.path"
        :blog-post="post"
      />
    </div>
  </main>
</template>
