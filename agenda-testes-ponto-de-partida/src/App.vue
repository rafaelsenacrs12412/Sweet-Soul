<!--
    A moldura: o cabeçalho, o menu e o rodapé ficam; a página aparece
    no RouterView. O menu tem as setas de voltar e avançar, para quando
    os botões do navegador não estão à vista (tela cheia, app instalado).
-->
<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

function voltarPagina() {
    router.back();
}

function avancarPagina() {
    router.forward();
}
</script>

<template>
     <header>
        
    </header>
</template>
