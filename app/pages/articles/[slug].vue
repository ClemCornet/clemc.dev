<script setup lang="ts">
const route = useRoute('articles-slug')
const path = `/articles/${route.params.slug}`

const { data: post } = await useAsyncData(path, () =>
  queryCollection('blog').path(path).first(),
)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })
}

useSeoMeta({
  title: post.value.title,
  ogTitle: post.value.title,
  description: post.value.description,
  ogDescription: post.value.description,
  ogType: 'article',
  articlePublishedTime: post.value.date,
})
</script>

<template>
  <main
    v-if="post"
    class="my-8"
  >
    <ArticleHeader :post="post" />
    <ContentRenderer
      class="mt-8"
      :value="post"
    />
  </main>
</template>
