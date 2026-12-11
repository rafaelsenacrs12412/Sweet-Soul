
<script setup>
</script>

<template>
    <footer class="w-full">
        <div class="flex flex-row relative h-40 items-center justify-center bg-[#D8C7FA] ">
            <img
             v-for="n in 2"
            :key="n"
            src="/src/assestsRafael/calda.png"
            alt="Sweet & Soul"
            class="h-[121px] w-auto size-1 bg-repeat-round"
            />
        </div>
    </footer>
</template>
