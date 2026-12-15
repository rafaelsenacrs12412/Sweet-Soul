<script setup lang="ts">
defineProps<{
    tipo: 'instagram' | 'whatsapp' | 'telefone';
    titulo: string;
    descricao: string;
}>();
</script>

<template>
    <div class="flex w-full items-center gap-4 text-left">
        <a
            v-if="tipo === 'instagram'"
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir Instagram"
            class="flex-none"
        >
            <img
                src="/src/assestsRafael/instagram.png"
                alt="Instagram"
                class="h-[clamp(72px,7vw,104px)] w-auto object-contain"
            >
        </a>

        <a
            v-else-if="tipo === 'whatsapp'"
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir WhatsApp"
            class="flex-none"
        >
            <img
                src="/src/assestsRafael/whatsapp.png"
                alt="WhatsApp"
                class="h-[clamp(72px,7vw,104px)] w-auto object-contain"
            >
        </a>

        <a
            v-else
            href="tel:"
            aria-label="Ligar"
            class="flex-none"
        >
            <img
                src="/src/assestsRafael/telefone.png"
                alt="Telefone"
                class="h-[clamp(72px,7vw,104px)] w-auto object-contain"
            >
        </a>

        <p class="m-0 flex flex-col gap-[2px] whitespace-nowrap leading-[1.15] text-[#52525b]">
            <strong class="font-[Arial] text-[clamp(22px,2vw,32px)] font-bold">
                {{ titulo }}
            </strong>
            <small class="font-[Arial] text-[clamp(14px,1.2vw,18px)] text-[#52525b]">
                {{ descricao }}
            </small>
        </p>
    </div>
</template>
