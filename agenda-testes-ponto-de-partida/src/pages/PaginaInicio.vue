
<script setup lang="ts">
import CartaoCategoria from '../components/CartaoCategoria.vue';
import { MOMENTOS } from '../historia.ts'
import fotoBolos from '../assestsManuel/Mask group (2).png';
import fotoSalgados from '../assestsManuel/image 4.png';
import fotoCupcake from '../assestsManuel/image 5.png';
import iconeWhatsapp from '../assestsManuel/icones/whatsapp.png';
import iconeInstagram from '../assestsManuel/icones/instagram-logo.png';
import iconeTelefone from '../assestsManuel/icones/call.png';


const CATEGORIAS = [
    { nome: 'Bolos', foto: fotoBolos },
    { nome: 'Salgados', foto: fotoSalgados },
    { nome: 'Cupcake', foto: fotoCupcake }
];

const CONTATOS= [
  {nome:'whatsapp', icone: iconeWhatsapp, valor:'(DDD)1234-5678'},
  {nome:'instagram', icone: iconeInstagram, valor:"@sweetnsoul"},
  {nome:'telefone1', icone: iconeTelefone, valor:'(DDD)1234-5678'},
   {nome:'telefone2', icone: iconeTelefone, valor:'(DDD)8765-4321'}
 ]


</script>

<template>

    <main>
        <!-- O banner: a foto com um escurecido por cima e a frase no meio -->
        <section class="relative flex h-72 items-center justify-center overflow-hidden md:h-96">
            <img src="/src/assestsManuel/1.webp" class="absolute inset-0 size-full object-cover " />
            <div class="absolute inset-0 bg-black/45"></div>
            <h1 class="relative m-0 max-w-xl px-6 text-center text-5xl font-bold indie-flower-regular text-white drop-shadow-lg md:text-6xl">
                Doçura para o corpo, beleza para a alma.
            </h1>
        </section>

        <!-- M1: as categorias -->
        <section class="mx-auto max-w-5xl px-5 py-12 text-center">
            <h2 class="mt-0 mb-8 text-3xl font-bold itim-regular">
                Tão <span class="text-[#ff7eb6]">bonitos</span> que te dará pena de comê-los!
            </h2>

            <div class=" indie-flower-regular grid grid-cols-1 gap-6 md:grid-cols-3">
                <CartaoCategoria v-for="categoria in CATEGORIAS" :key="categoria.nome" :nome="categoria.nome" :foto="categoria.foto" />
            </div>

            <RouterLink to="/loja" class="mt-8 inline-block rounded-full  bg-[#ff7eb6] px-6 py-2 text-xl font-bold text-black shadow hover:bg-[#FFEB99] transition-colors">
                Confira os nossos produtos!
            </RouterLink>
        </section>

        <!-- O risco amarelo que separa as seções -->
        <svg viewBox="0 0 400 24" preserveAspectRatio="none" class="h-6 w-full" aria-hidden="true">
            <path d="M0 12 Q 25 0 50 12 T 100 12 T 150 12 T 200 12 T 250 12 T 300 12 T 350 12 T 400 12" fill="none" stroke="#f4d35e" stroke-width="4" />
        </svg>

        <!-- M2: momentos felizes -->
        <section class="mx-auto max-w-5xl px-5 py-12 text-center">
            <h2 class="mt-0 mb-8 text-3xl font-bold itim-regular">
                <span class="text-[#ff7eb6] ">Doce</span> cai muito bem com
                <span class="text-[#ff7eb6]">momentos felizes</span>!
            </h2>

            <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
                <img src="/src/assestsManuel/Mask group (1).png"  class="aspect-4/3 w-auto h-auto border-8  border-l-[#D9BB3E]  border-r-[#D9BB3E] border-t-[#937F2C] border-b-[#937F2C] object-none shadow-xl" />
                <img src="/src/assestsManuel/Mask group.png" class="aspect-4/3 w-auto h-auto border-8 border-l-[#D9BB3E] border-r-[#D9BB3E]  border-t-[#937F2C] border-b-[#937F2C] object-none shadow-xl" />
            </div>

            <RouterLink to="/eventos" class="mt-8 inline-block rounded-full bg-[#ff7eb6] px-6 py-2 text-xl font-bold text-black shadow-[lightgrey] hover:bg-[#FFEB99] transition-colors">
                Conheça os nossos eventos!
            </RouterLink>
        </section>

        <!-- M2: a faixa de contatos -->
        <img src="/src/assestsManuel/floreios/caldaazul.png" class="mask-t-from-[white]">
        <section class="bg-white px-5 py-10 text-center text-black">
            <h2 class="mt-0 mb-6 text-3xl font-bold">Faça seu pedido pelos nossos contatos</h2>

            <ul class="mx-auto grid max-w-5xl list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
                <li v-for="contato in CONTATOS" :key="contato.nome" class="rounded-lg bg-white/20 p-4 justify-center items-center flex flex-col gap-2 text-center shadow-lg">
                    <img :src="contato.icone" alt="" class="block text-4xl h-1/2 w-1/2 " />
                    <span class="wrap-break-word">{{ contato.valor }}</span>
                </li>
            </ul>
        </section>
   
        <section class="mb-12 text-center">
            <h1 class="mt-0 mb-4 text-5xl font-bold">
                <span aria-hidden="true">🎂</span> Nossa História <span aria-hidden="true">🎨</span>
            </h1>
            <p class="mx-auto max-w-xl text-xl indie-flower-regular">
                Nossa história reflete tudo e mais sobre quem somos. Colocamos amor em cada grão de farinha e granulado!
            </p>
          </section>

        
            <ol class="mx-auto my-0 max-w-xl list-none border-l-4 border-[#ff7eb6] p-0">
        <li v-for="momento in MOMENTOS" :key="momento.ano" class="relative mb-10 ml-8 last:mb-0">
            <!-- A bolinha, em cima da linha. -->
            <span class="absolute top-8 -left-[2.7rem] size-6 rounded-full border-4 border-[#ff7eb6] bg-[#F3F2EC]"></span>

            <div class="rounded-lg bg-white p-4 text-center shadow-lg">
                <p class="m-0 text-2xl font-bold">🧁 {{ momento.ano }} 🧁</p>
                <img :src="momento.foto" alt="" class="my-3 aspect-4/3 w-full rounded border border-stone-700 object-cover" />
                <p class="m-0 text-xl indie-flower-regular">{{ momento.texto }}</p>
            </div>
        </li>
    </ol>
    </main>
</template>


