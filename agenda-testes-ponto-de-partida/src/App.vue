<!--
    A moldura: o cabeçalho, o menu e o rodapé ficam; a página aparece
    no RouterView. O menu tem as setas de voltar e avançar, para quando
    os botões do navegador não estão à vista (tela cheia, app instalado).
-->

<script setup>
import Cabecalho from './components/Cabecalho.vue'
import Rodape from './components/Rodape.vue';
</script>

<template>
    <div class="relative isolate flex min-h-screen flex-col">
        <div
            class="fixed inset-0 -z-10 bg-[url('/src/assestsRafael/Fundo.png')] bg-repeat opacity-60"
            aria-hidden="true"
        ></div>
        <div>
            <header>
                <Cabecalho />
            </header>
        </div>
        
        <main class="flex-1">
            <RouterView />
        </main>
        
        <footer class="mt-auto ">
            <Rodape />
        </footer>
    </div>
</template>

