<script setup lang="ts">
import { computed, ref } from 'vue';
import CartaoProduto from '../components/CartaoProduto.vue';
import FiltroCategorias from '../components/FiltroCategorias.vue';
import { produtos, type Categoria } from '../produtos';

type FiltroCategoria = Categoria | 'todas';
const categoriaSelecionada = ref<FiltroCategoria>('todas');

const produtosVisiveis = computed(() => {
  if (categoriaSelecionada.value === 'todas') {
    return produtos;
  }

  return produtos.filter(
    (produto) => produto.categoria === categoriaSelecionada.value,
  );
});
</script>

<template>
  <div class="pagina-loja">
    <main>
      <BannerCarrossel />

      <section class="apresentacao">
        <h1>
          O sabor que
          <span class="apresentacao__script">conquista</span> 
          <span class="apresentacao__destaque">gerações</span>
        </h1>
      </section>

      <section class="catalogo" aria-labelledby="catalogo-titulo">
        <header class="catalogo__cabecalho">
          <h2 id="catalogo-titulo">
            Conheça abaixo toda nossa linha de produtos de dar água na boca.
          </h2>
        </header>

        <FiltroCategorias v-model="categoriaSelecionada" />

        <p class="catalogo__quantidade" aria-live="polite">
        </p>

        <div v-if="produtosVisiveis.length" class="produtos-grid">
          <CartaoProduto
            v-for="produto in produtosVisiveis"
            :key="`${produto.categoria}-${produto.nome}`"
            :produto="produto"
          />
        </div>
        <p v-else class="catalogo__vazio">
          Ainda não há produtos nesta categoria.
        </p>
      </section>
    </main>
  </div>
</template>
<style> 
 @import url('https://fonts.googleapis.com/css2?family=Special+Elite&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Indie+Flower&family=Itim&display=swap');
</style>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Coming+Soon&family=Playfair+Display:wght@500;600&family=Poppins:wght@400;500;600&display=swap');

:global(body) {
  margin: 0;
}
  

.pagina-loja {
  --rosa: #c2185b;
  --rosa-claro: #fde4ec;
  --rosa-medio: #f4a6bf;
  --dourado: #d4a017;
  --creme: #fffaf7;
  --texto: #4a3238;
  --texto-suave: #7d6468;

  min-height: 100vh;
  background: var(--creme);
  color: var(--texto);
  font-family: 'Poppins', system-ui, sans-serif;
}

/* ---------- Apresentação ---------- */
.apresentacao {
  padding: clamp(2.5rem, 7vw, 4.5rem) 1rem 2rem;
  text-align: center;
  background: radial-gradient(ellipse at 50% 0%, var(--rosa-claro), transparent 26rem);
}

.apresentacao__marca {
  margin: 0 0 0.75rem;
  color: var(--rosa);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.apresentacao h1 {
  margin: 0 auto;
  max-width: 18ch;
  font-family: 'Special Elite', serif;
  font-size: clamp(2.2rem, 6.5vw, 4.2rem);
  font-weight: 500;
  line-height: 1.1;
  color: var(--rosa);
}

.apresentacao__script {
  display: inline-block;
  margin: 0 0.1em;
  font-family: 'Special Elite';
  font-size: 1.15em;
  font-weight: 600;
  color: var(--texto);
}

.apresentacao__destaque {
  display: block;
  color: var(--dourado);
}

.apresentacao__descricao {
  max-width: 36rem;
  margin: 1.25rem auto 0;
  color: var(--texto-suave);
  line-height: 1.7;
}

/* ---------- Catálogo ---------- */
.catalogo {
  width: min(100%, 72rem);
  margin-inline: auto;
  padding: 1rem 1rem 3rem;
}

.catalogo__cabecalho {
  text-align: center;
}

.catalogo__cabecalho h2 {
  margin: 0;
  color: #171717;
  font-family: 'Poppins', system-ui, sans-serif;
  font-size: clamp(1rem, 2vw, 1.15rem);
  font-weight: 400;
}

.catalogo__quantidade {
  margin: 1.25rem 0 1rem;
  text-align: center;
  color: var(--texto-suave);
  font-size: 0.85rem;
}

.produtos-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.catalogo__vazio {
  padding: 2.5rem 1rem;
  text-align: center;
  color: var(--texto-suave);
}

@media (min-width: 640px) {
  .produtos-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }
}

@media (min-width: 960px) {
  .produtos-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
  }
}
</style>