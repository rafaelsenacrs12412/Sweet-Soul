
<script setup>
import { menuCor } from '../composables/menuColorido';

const { botaoSelecionado } = menuCor('azul'); // Ativa o tema azul para todo o rodapé

</script>

<template>
    <footer class="w-full">
        <div class="relative flex h-[clamp(390px,34vw,550px)] min-h-[390px] justify-center overflow-hidden bg-[#D8C7FA] max-[900px]:h-[clamp(420px,70vw,520px)]">
            <img
                v-for="n in 2"
                :key="n"
                src="/src/assestsRafael/calda.png"
                class="h-[clamp(72px,7vw,120px)] w-auto object-contain"
            />
            <div class="absolute inset-0 flex flex-col items-center justify-end gap-[clamp(10px,1.2vw,20px)] px-4 pt-6 text-center">
                <b class="font-['Itim'] text-[clamp(24px,2.2vw,38px)] leading-[1.2]">Agradecemos à preferência! <br /> volte sempre!</b>

                <div class="flex items-center justify-center gap-[clamp(24px,4vw,64px)]">
                <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir Instagram"
                >
                    <img
                        src="/src/assestsRafael/instagram.png"
                        alt="Instagram"
                        class="h-[clamp(52px,6vw,100px)] w-auto object-contain"
                    >
                </a>

                <a
                    href="https://wa.me/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir WhatsApp"
                >
                    <img
                        src="/src/assestsRafael/whatsapp.png"
                        alt="WhatsApp"
                        class="h-[clamp(52px,6vw,100px)] w-auto object-contain"
                    >
                </a>

                <a
                    href="tel:"
                    aria-label="Ligar"
                >
                    <img
                        src="/src/assestsRafael/telefone.png"
                        alt="Telefone"
                        class="h-[clamp(52px,6vw,100px)] w-auto object-contain"
                    >
                </a>
            </div>

                <nav
                    class="flex max-w-full items-center justify-center gap-[clamp(12px,2.2vw,36px)] overflow-x-auto whitespace-nowrap px-2 font-['Indie_Flower'] text-[clamp(18px,1.8vw,32px)] leading-[1.1] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    aria-label="Menu do rodapé"
                >

                    <RouterLink to="/" :class="botaoSelecionado('/')">  Início </RouterLink>

                    <RouterLink to="/loja" :class="botaoSelecionado('/loja')"> Loja </RouterLink>

                    <RouterLink to="/eventos" :class="botaoSelecionado('/eventos')"> Eventos </RouterLink>

                    <RouterLink to="/encomendas" :class="botaoSelecionado('/encomendas')"> Encomendas & Contatos </RouterLink>

                    <RouterLink to="/feedback" :class="botaoSelecionado('/feedback')"> Feedback </RouterLink>
                </nav>

                <div>
                    <img
                        src="/src/assestsRafael/logo.png"
                        alt="Sweet & Soul"
                        class="h-[clamp(100px,9vw,160px)] w-auto object-contain"
                    >
                </div>

            </div>
        </div>
    </footer>
</template>
