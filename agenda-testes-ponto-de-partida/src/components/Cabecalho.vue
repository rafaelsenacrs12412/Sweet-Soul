<!--
 O cabecalho fica aqui, é onde ficam os links de inicio que redirecionam em para cada pagina, e a faixa amarela.
-->
<script setup lang="ts">
import { menuCor } from '../composables/menuColorido';

const { botaoSelecionado } = menuCor(); // Já vem rosa por padrão

</script>

<template>
    <header class="relative z-10 min-h-[calc(clamp(82px,7.5vw,124px)_+_58px)] bg-[#ffe999] max-[900px]:min-h-0">
        <div class="relative flex items-start h-[clamp(76px,8vw,112px)] px-[clamp(16px,2vw,32px)]">
            <img
                src="/src/assestsRafael/Logo.png"
                alt="Sweet & Soul"
                class="relative z-[1] h-[clamp(150px,13vw,220px)] w-auto object-contain"
            />
        </div>

        <nav
            class="absolute top-[clamp(82px,7.5vw,124px)] left-[clamp(260px,24vw,420px)] right-[clamp(16px,2vw,32px)] flex min-h-[58px] items-center gap-[clamp(12px,2.2vw,36px)] overflow-x-auto whitespace-nowrap font-['Indie_Flower'] text-[clamp(30jpx,1.8vw,32px)] leading-[1.1] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-[900px]:static max-[900px]:w-full max-[900px]:min-h-[72px] max-[900px]:box-border max-[900px]:px-4 max-[900px]:pb-3"
            aria-label="Menu principal"
        >

            <RouterLink to="/" :class="botaoSelecionado('/')">  Início </RouterLink>

            <RouterLink to="/loja" :class="botaoSelecionado('/loja')"> Loja </RouterLink>

            <RouterLink to="/eventos" :class="botaoSelecionado('/eventos')"> Eventos </RouterLink>

            <RouterLink to="/encomendas" :class="botaoSelecionado('/encomendas')"> Encomendas & Contatos </RouterLink>

            <RouterLink to="/feedback" :class="botaoSelecionado('/feedback')"> Feedback </RouterLink>
        </nav>

    </header>
</template>
```


