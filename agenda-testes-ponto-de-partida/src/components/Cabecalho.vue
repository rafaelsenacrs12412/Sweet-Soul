<!--
 O cabecalho fica aqui, é onde ficam os links de inicio que redirecionam em para cada pagina, e a faixa amarela.
-->
<script setup lang="ts">
import { menuCor } from '../composables/menuColorido';

const { botaoSelecionado } = menuCor(); // Já vem rosa por padrão

</script>

<template>
    <header>
        <div class="relative flex h-25 items-start bg-[#ffe999] px-6">
            <img
            src="/src/assestsRafael/Logo.png"
            alt="Sweet & Soul"
            class="h-55 w-auto"
            />
        </div>

        <div class="flex ml-[400px] mt-[12px] items-center gap-7 text-4xl 'indie-flower-regular'">

            <RouterLink to="/" :class="botaoSelecionado('/')">  Início </RouterLink>

            <RouterLink to="/loja" :class="botaoSelecionado('/loja')"> Loja </RouterLink>

            <RouterLink to="/eventos" :class="botaoSelecionado('/eventos')"> Eventos </RouterLink>

            <RouterLink to="/encomendas" :class="botaoSelecionado('/encomendas')"> Encomendas & Contatos </RouterLink>

            <RouterLink to="/feedback" :class="botaoSelecionado('/feedback')"> Feedback </RouterLink>
        </div>

    </header>
</template>
```


