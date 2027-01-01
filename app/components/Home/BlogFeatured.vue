<script setup lang="ts">
const { data: posts } = await useAsyncData('blog-featured', () =>
  queryCollection('blog')
    .select('path', 'title', 'description', 'date')
    .order('date', 'DESC')
    .limit(3)
    .all(),
)
</script>

<template>
  <section class="flex flex-col gap-4">
    <h2 class="text-md font-bold">
      Featured posts:
    </h2>
    <BlogCard
      v-for="post in posts"
      :key="post.path"
      :blog-post="post"
    />
  </section>
</template>
