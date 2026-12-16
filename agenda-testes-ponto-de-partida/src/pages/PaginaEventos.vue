<script setup>
import fotoEventoPrincipal from '../assestsManuel/Rectangle 76.png';
import fotoEventoDois from '../assestsManuel/images (1).jpg';
import fotoEventoTres from '../assestsManuel/Rectangle 82.png';

const FOTOS=[
   { arquivo: fotoEventoPrincipal, larga: true },
    { arquivo: fotoEventoDois, larga: false }, 
   { arquivo: fotoEventoTres, larga: false }
]

</script>

<template>
 <main class="mx-auto max-w-5xl px-5 py-12">
        <!-- O convite: texto e botão de um lado, o bolo do outro -->
        <section class="grid grid-cols-1 items-center gap-8 text-center md:grid-cols-2 md:text-left">
            <div>
                <h1 class="mt-0 mb-6 text-4xl itim-regular font-bold">Seu evento fica ainda mais doce com a gente!</h1>
                <h2 class="mt-0 mb-6 text-2xl indie-flower-regular font-bold">Está planejando um aniversário, chá de bebê, casamento, confraternização 
                  ou qualquer outro momento especial? Deixe a parte mais doce com a gente! 💕<br><br>
                  Na nossa confeitaria, preparamos tudo com muito carinho para tornar seu evento ainda mais
                   especial. Você pode escolher entre diferentes opções de doces, bolos, sobremesas e kits personalizados
                    de acordo com o estilo e a quantidade de convidados.<br><br>
                    Entre em contato conosco, conte um pouco sobre o seu evento e montaremos uma proposta especial para você. 🎂🧁
                     Seu momento merece ser celebrado com muito sabor! 💖</h2>
                <RouterLink to="/encomendas" class="inline-block rounded-full bg-[#ff7eb6] px-6 py-2 text-xl font-bold itim-regular text-black shadow hover:brightness-95">
                    Fazer evento
                </RouterLink>
            </div>

            <svg viewBox="0 0 200 220" class="mx-auto w-56" role="img" aria-label="Ilustração de um bolo de três andares">
                <ellipse cx="100" cy="205" rx="85" ry="10" fill="#e5dfd3" />
                <rect x="30" y="150" width="140" height="50" rx="8" fill="#ffc2dd" stroke="#44403c" stroke-width="3" />
                <rect x="50" y="105" width="100" height="45" rx="8" fill="#ffffff" stroke="#44403c" stroke-width="3" />
                <rect x="70" y="65" width="60" height="40" rx="8" fill="#ffc2dd" stroke="#44403c" stroke-width="3" />
                <rect x="95" y="38" width="10" height="27" fill="#3d8fe0" stroke="#44403c" stroke-width="2" />
                <path d="M100 18 C 92 28 94 36 100 36 C 106 36 108 28 100 18 Z" fill="#f4b400" stroke="#44403c" stroke-width="2" />
            </svg>
        </section>

        <!-- A grade: uma foto larga em cima e duas embaixo -->
        <section class="mt-16 text-center">
            <h1 class="mt-0 mb-8 text-3xl font-bold itim-regular">✨Alguns dos eventos que atendemos!✨</h1>

            <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                <img
                    v-for="foto in FOTOS"
                    :key="foto.arquivo"
                    :src="foto.arquivo"
                    alt=""
                    class="w-full rounded-lg object-cover shadow-lg"
                    :class="foto.larga ? 'aspect-4/3 md:col-span-2 md:aspect-video' : 'aspect-4/3'"
                />
            </div>
        </section>
    </main>
</template>