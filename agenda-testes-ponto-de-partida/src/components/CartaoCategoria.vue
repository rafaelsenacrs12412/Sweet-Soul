<script setup lang="ts">
defineProps<{
    nome: string;
    foto: string;
}>();
</script>

<template>
    <article class="rounded-xl bg-white p-3 text-center shadow-lg">
        <img :src="foto" alt="" class="aspect-square w-full rounded-lg object-cover" />
        <h3 class="mt-3 mb-1 text-3xl font-bold">{{ nome }}</h3>
    </article>
</template>
