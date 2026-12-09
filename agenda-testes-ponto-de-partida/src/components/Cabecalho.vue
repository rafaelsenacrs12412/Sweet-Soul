<!--
 O cabecalho fica aqui, é onde ficam os links de inicio que redirecionam em para cada pagina, e a faixa amarela.
-->
<script setup lang="ts">

</script>

<template>
    <header class="w-full  px-6 py-4">
        <div class="bg-amber-300">
        </div>

        <div class="flex gap-8">
            <RouterLink to="/">Inicio  </RouterLink>
            <RouterLink to="/loja">Loja  </RouterLink>
            <RouterLink to="/eventos">Eventos  </RouterLink>
            <RouterLink to="/encomendas">Encomendas e Contatos  </RouterLink>
            <RouterLink to="/feedback">Feedback  </RouterLink>
        </div>
    </header>
</template>

