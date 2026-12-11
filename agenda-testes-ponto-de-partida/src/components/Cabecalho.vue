<!--
 O cabecalho fica aqui, é onde ficam os links de inicio que redirecionam em para cada pagina, e a faixa amarela.
-->
<script setup lang="ts">
</script>

<template>
    <header>
        <div class="relative flex h-25 items-start bg-[#ffe999] px-6">
            <img
            src="/src/assestsRafael/Logo.png"
            alt="Sweet & Soul"
            class="h-50 w-auto"
            />
        </div>

        <div class="flex ml-[380px] mt-[15px] items-center gap-7 text-4xl ">

            <RouterLink to="/" class="hover:text-[#de73c4] font-['Indie_Flower']">  Início </RouterLink>

            <RouterLink to="/loja" class="hover:text-[#de73c4] font-['Indie_Flower']"> Loja </RouterLink>

            <RouterLink to="/eventos" class="hover:text-[#de73c4] font-['Indie_Flower']"> Eventos </RouterLink>

            <RouterLink to="/encomendas" class="hover:text-[#de73c4] font-['Indie_Flower']"> Encomendas & Contatos </RouterLink>

            <RouterLink to="/feedback" class="hover:text-[#de73c4] font-['Indie_Flower']"> Feedback </RouterLink>
        </div>

    </header>
</template>
```


