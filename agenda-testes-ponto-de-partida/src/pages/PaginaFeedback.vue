<script setup>
</script>

<template>
    <main class="mx-auto w-[min(1400px,calc(100%-clamp(32px,8vw,96px)))] py-[clamp(40px,5vw,72px)]">
        <h1 class="mx-auto max-w-[1100px] text-center font-['Itim'] text-[clamp(36px,4vw,64px)] leading-[1.25] text-[#1f2937]">
            Confira algumas <span class="text-[#f4a7d6]">doces</span> histórias de
            pessoas que foram tocadas pelo nosso trabalho:
        </h1>

        <section class="mt-[clamp(40px,5vw,72px)] pb-[clamp(64px,8vw,120px)] space-y-[clamp(56px,7vw,96px)]">
            <article class="grid items-center gap-[clamp(24px,5vw,64px)] lg:grid-cols-2">
                <img
                    src="/src/assestsRafael/feedback-renata.png"
                    alt="Pedido recebido por Renata"
                    class="order-1 h-[clamp(280px,34vw,520px)] w-full rounded-sm object-cover"
                >
                <div class="order-2 px-[clamp(8px,3vw,48px)] text-left">
                    <h2 class="font-['Itim'] text-[clamp(28px,2.8vw,46px)] leading-[1.25] text-[#111827]">
                        Renata, amante de doce:
                    </h2>
                    <blockquote class="mt-[clamp(24px,3vw,44px)] font-['Indie_Flower'] text-[clamp(24px,2.5vw,42px)] leading-[1.45] text-[#52525b]">
                        “Eu amei! Massa fofinha, cobertura leve e recheio muito saboroso! Super recomendo!”
                    </blockquote>
                </div>
            </article>

            <article class="grid items-center gap-[clamp(24px,5vw,64px)] lg:grid-cols-2">
                <div class="order-2 px-[clamp(8px,3vw,48px)] text-left lg:order-1">
                    <h2 class="font-['Itim'] text-[clamp(28px,2.8vw,46px)] leading-[1.25] text-[#111827]">
                        Manoel Gomes, um bom amigo:
                    </h2>
                    <blockquote class="mt-[clamp(24px,3vw,44px)] font-['Indie_Flower'] text-[clamp(24px,2.5vw,42px)] leading-[1.45] text-[#52525b]">
                        “Encomendei no domingo à tarde, e segunda de tarde já estava pronto. Meu amigo adorou!”
                    </blockquote>
                </div>
                <img
                    src="/src/assestsRafael/feedback-manoel.png"
                    alt="Pedido recebido por Manoel Gomes"
                    class="order-1 h-[clamp(280px,34vw,520px)] w-full rounded-sm object-cover lg:order-2"
                >
            </article>

            <article class="grid items-center gap-[clamp(24px,5vw,64px)] lg:grid-cols-2">
                <img
                    src="/src/assestsRafael/feedback-ednaldo.png"
                    alt="Pedido recebido por Ednaldo Pereira"
                    class="order-1 h-[clamp(280px,34vw,520px)] w-full rounded-sm object-cover"
                >
                <div class="order-2 px-[clamp(8px,3vw,48px)] text-left">
                    <h2 class="font-['Itim'] text-[clamp(28px,2.8vw,46px)] leading-[1.25] text-[#111827]">
                        Ednaldo Pereira, genro com sogros exigentes:
                    </h2>
                    <blockquote class="mt-[clamp(24px,3vw,44px)] font-['Indie_Flower'] text-[clamp(24px,2.5vw,42px)] leading-[1.45] text-[#52525b]">
                        “Precisava de uma sobremesa elegante, e essa loja certamente não decepcionou!”
                    </blockquote>
                </div>
            </article>

            <article class="flex flex-col items-center text-center">
                <img
                    src="/src/assestsRafael/feedback-fernanda.png"
                    alt="Pedido recebido por Fernanda e Fábio"
                    class="h-[clamp(320px,36vw,520px)] w-[clamp(320px,36vw,520px)] rounded-full border-[clamp(12px,1.2vw,20px)] border-[#b8a23a] object-cover"
                >
                <div class="mt-[clamp(32px,4vw,56px)] max-w-[900px] text-center">
                    <h2 class="font-['Itim'] text-[clamp(28px,2.8vw,46px)] leading-[1.25] text-[#111827]">
                        Fernanda e Fábio, agora casados, relatam a importância de nossa participação:
                    </h2>
                    <blockquote class="mt-[clamp(24px,3vw,44px)] font-['Indie_Flower'] text-[clamp(24px,2.5vw,42px)] leading-[1.45] text-[#52525b]">
                        “Foi o dia mais importante de nossas vidas, e precisávamos de um bolo que não fosse apenas saboroso, mas também belo como nossa união. Sweet & Soul não nos decepcionou!”
                    </blockquote>
                </div>
            </article>
        </section>
    </main>
</template>

