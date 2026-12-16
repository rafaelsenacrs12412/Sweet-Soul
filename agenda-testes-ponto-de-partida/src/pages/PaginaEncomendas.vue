<script setup>
</script>

<template>
    <main class="mx-auto grid w-[min(1400px,calc(100%-clamp(48px,8vw,96px)))] min-h-[calc(100vh-250px)] grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] gap-[clamp(32px,7vw,120px)] px-0 py-[clamp(40px,5vw,80px)] text-left font-['Indie_Flower'] text-[#52525b] max-[900px]:w-[min(calc(100%-32px),700px)] max-[900px]:grid-cols-1 max-[900px]:mx-auto">
        <section class="min-w-0">
            <h1 class="m-0 text-[clamp(48px,4vw,64px)] font-normal leading-[1.2] text-[#de73c4]">Como Fazer uma encomenda?</h1>
            <p class="my-[clamp(10px,1.5vw,20px)] text-[clamp(20px,1.8vw,30px)] leading-[1.35]">
                Você pode fazer encomendas tanto nas nossas lojas físicas quanto
                digitalmente pelos nossos contatos.
            </p>

            <img
                src="../assestsRafael/confeitaria.png"
                alt="Confeitaria Sweet & Soul"
                class="mx-auto mt-[clamp(20px,3vw,40px)] block h-auto max-h-[clamp(300px,36vw,480px)] w-[min(100%,620px)] object-contain"
            >

            <h2 class="mt-[clamp(24px,4vw,48px)] text-[clamp(48px,4vw,64px)] font-normal leading-[1.2] text-[#de73c4]">O que pode ser encomendado?</h2>
            <p class="my-[clamp(10px,1.5vw,20px)] text-[clamp(20px,1.8vw,30px)] leading-[1.35]">
                Caso vá à loja, terá confeitos simples como salgados, doces e bolos.
                Caso queira algo mais elaborado, podemos fazer desde confeitos para
                eventos como casamento e aniversário até doces personalizados.
            </p>
        </section>

        <section class="relative left-0 max-w-full max-[900px]:mt-4">
            <h1 class="m-0 w-fit text-left text-[clamp(48px,4vw,64px)] font-normal leading-[1.2] text-[#de73c4]">Fale conosco:</h1>
            <div class="mt-[clamp(24px,4vw,48px)] flex w-fit flex-col items-start gap-[clamp(18px,2.5vw,32px)] text-[clamp(20px,1.8vw,30px)]">
                <div class="flex w-full items-center gap-4 text-left">
                    <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="flex-none">
                        <img
                            src="/src/assestsRafael/instagram.png"
                            alt="Instagram"
                            class="h-[clamp(72px,7vw,104px)] w-auto object-contain"
                        >
                    </a>
                    <p class="m-0 flex flex-col gap-[2px] whitespace-nowrap leading-[1.15] text-[#52525b]">
                        <strong class="font-[Arial] text-[clamp(22px,2vw,32px)] font-bold">@sweetmsoul</strong>
                        <small class="font-[Arial] text-[clamp(14px,1.2vw,18px)] text-[#52525b]">Para a visualização dos produtos</small>
                    </p>
                </div>

                <div class="flex w-full items-center gap-4 text-left">
                    <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" class="flex-none">
                        <img
                            src="/src/assestsRafael/whatsapp.png"
                            alt="WhatsApp"
                            class="h-[clamp(72px,7vw,104px)] w-auto object-contain"
                        >
                    </a>
                    <p class="m-0 flex flex-col gap-[2px] whitespace-nowrap leading-[1.15] text-[#52525b]">
                        <strong class="font-[Arial] text-[clamp(22px,2vw,32px)] font-bold">(DDD) 1234-5678</strong>
                        <small class="font-[Arial] text-[clamp(14px,1.2vw,18px)] text-[#52525b]">Para contato direto/Encomendas rápidas</small>
                    </p>
                </div>

                <div class="flex w-full items-center gap-4 text-left">
                    <a href="tel:" aria-label="Telefone" class="flex-none">
                        <img
                            src="/src/assestsRafael/telefone.png"
                            alt="Telefone"
                            class="h-[clamp(72px,7vw,104px)] w-auto object-contain"
                        >
                    </a>
                    <p class="m-0 flex flex-col gap-[2px] whitespace-nowrap leading-[1.15] text-[#52525b]">
                        <strong class="font-[Arial] text-[clamp(22px,2vw,32px)] font-bold">(DDD) 1234-5678</strong>
                        <small class="font-[Arial] text-[clamp(14px,1.2vw,18px)] text-[#52525b]">Para contato de emergência</small>
                    </p>
                </div>
            </div>
        </section>
    </main>
</template>
