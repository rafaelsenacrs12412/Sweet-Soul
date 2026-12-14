
<script setup>
import { menuCor } from '../composables/menuColorido';

const { botaoSelecionado } = menuCor('azul'); // Ativa o tema azul para todo o rodapé

</script>

<template>
    <footer class="w-full">
        <div class=" flex flex-row relative h-[550px] items-start justify-center bg-[#D8C7FA] ">
            <img
                v-for="n in 2"
                :key="n"
                src="/src/assestsRafael/calda.png"
                class="h-[121px] w-auto size-1 bg-repeat-round"
            />
            <div class="absolute inset-0 flex flex-col items-center justify-end gap-6">
                <b class="text-4xl itim-regular text-center leading-[1.2] ">Agradecemos à preferência! <br /> volte sempre!</b>

                <div class="flex flex-row items-center justify-center gap-10">
                <img
                    src="/src/assestsRafael/instagram.png"
                    class="h-25 w-auto hover:bg-[#de73c4] transition-colors "
                >

                <img
                    src="/src/assestsRafael/whatsapp.png"
                    class="h-25 w-auto hover:text-[#de73c4] transition-colors"
                >

                <img
                    src="/src/assestsRafael/telefone.png"
                    class="h-25 w-auto hover:text-[#de73c4]"
                >
                </div>

                <div class="flex ml-[20px] items-center gap-7 text-4xl 'Indie_Flower'">

                    <RouterLink to="/" :class="botaoSelecionado('/')">  Início </RouterLink>

                    <RouterLink to="/loja" :class="botaoSelecionado('/loja')"> Loja </RouterLink>

                    <RouterLink to="/eventos" :class="botaoSelecionado('/eventos')"> Eventos </RouterLink>

                    <RouterLink to="/encomendas" :class="botaoSelecionado('/encomendas')"> Encomendas & Contatos </RouterLink>

                    <RouterLink to="/feedback" :class="botaoSelecionado('/feedback')"> Feedback </RouterLink>
                </div>

                <div>
                    <img
                        src="/src/assestsRafael/logo.png"
                        class="h-40"
                    >
                </div>

            </div>
        </div>
    </footer>
</template>
