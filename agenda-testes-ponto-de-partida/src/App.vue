<!--
    A moldura: o cabeçalho, o menu e o rodapé ficam; a página aparece
    no RouterView. O menu tem as setas de voltar e avançar, para quando
    os botões do navegador não estão à vista (tela cheia, app instalado).
-->

<script setup>
import Cabecalho from './components/cabecalho.vue'
import Rodape from './components/Rodape.vue';
</script>

<template>
    <div>
        <Cabecalho />
    </div>

        <main>
            <RouterView />
        </main>

        <Rodape />
</template>

