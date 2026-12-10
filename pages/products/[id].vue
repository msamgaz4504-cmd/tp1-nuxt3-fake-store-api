<template>
    <div>
        <ProductDetails v-if="product" :product="product" />
    </div>
</template>

<script setup>
    const route = useRoute()
    definePageMeta({ layout: 'product' })
    const { data: product } = await useFetch(() => `https://fakestoreapi.com/products/${route.params.id}`, { server: false })
</script>

<style scoped>
    p {
        margin: 20px 0;
    }

    h2 {
        margin-bottom: 20px;
        font-size: 32px;
    }
</style>
