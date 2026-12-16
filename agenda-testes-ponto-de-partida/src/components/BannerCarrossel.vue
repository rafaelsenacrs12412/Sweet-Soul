<script setup lang="ts">
import { useCarrossel } from '../composables/useCarrossel';

const quantidadeDeFotos = 3;
const { fotoAtual, irPara } = useCarrossel(quantidadeDeFotos, 5000);

function anterior() {
    irPara((fotoAtual.value - 1 + quantidadeDeFotos) % quantidadeDeFotos);
}

function proximo() {
    irPara((fotoAtual.value + 1) % quantidadeDeFotos);
}
</script>

<template>
    <section
        class="relative mt-3 h-[clamp(180px,30vw,400px)] w-full overflow-hidden bg-[#4a3238]"
        aria-label="Destaques da confeitaria"
        aria-roledescription="carrossel"
    >
        <img
            v-if="fotoAtual === 0"
            src="/src/assestsManuel/1.webp"
            alt="Cupcakes decorados da confeitaria"
            class="absolute inset-0 h-full w-full object-cover"
        >
        <img
            v-else-if="fotoAtual === 1"
            src="/src/assestsManuel/Rectangle 76.png"
            alt="Mesa de doces para eventos"
            class="absolute inset-0 h-full w-full object-cover"
        >
        <img
            v-else
            src="/src/assestsManuel/Rectangle 82.png"
            alt="Mesa decorada com bolo e doces para uma comemoração"
            class="absolute inset-0 h-full w-full object-cover"
        >

        <div class="absolute inset-0 bg-black/25"></div>

        <button
            type="button"
            aria-label="Imagem anterior"
            class="absolute left-4 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-3xl text-white transition-colors hover:bg-black/70"
            @click="anterior"
        >
            ‹
        </button>

        <button
            type="button"
            aria-label="Próxima imagem"
            class="absolute right-4 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-3xl text-white transition-colors hover:bg-black/70"
            @click="proximo"
        >
            ›
        </button>

        <div class="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-3">
            <button
                v-for="indice in quantidadeDeFotos"
                :key="indice"
                type="button"
                :aria-label="`Mostrar imagem ${indice}`"
                :aria-current="fotoAtual === indice - 1 ? 'true' : undefined"
                :class="fotoAtual === indice - 1 ? 'h-3 w-8 rounded-full bg-white' : 'size-3 rounded-full bg-white/60'"
                @click="irPara(indice - 1)"
            ></button>
        </div>
    </section>
</template>
