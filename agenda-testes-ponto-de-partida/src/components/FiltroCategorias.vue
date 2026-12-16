<script setup lang="ts">
import type { Categoria } from '../produtos';

type FiltroCategoria = Categoria | 'todas';

const categoriaSelecionada = defineModel<FiltroCategoria>({ required: true });

const categorias: { valor: FiltroCategoria; nome: string }[] = [
  { valor: 'todas', nome: 'Todos' },
  { valor: 'doces', nome: 'Doces' },
  { valor: 'cucas', nome: 'Cucas' },
  { valor: 'sobremesas', nome: 'Sobremesas' },
  { valor: 'tortas-especiais', nome: 'Tortas especiais' },
];
</script>

<template>
  <div class="filtros" role="group" aria-label="Filtrar produtos por categoria">
    <button
      v-for="categoria in categorias"
      :key="categoria.valor"
      class="filtros__botao"
      :class="{ 'filtros__botao--selecionado': categoriaSelecionada === categoria.valor }"
      type="button"
      :aria-pressed="categoriaSelecionada === categoria.valor"
      @click="categoriaSelecionada = categoria.valor"
    >
      {{ categoria.nome }}
    </button>
  </div>
</template>

<style scoped>
.filtros {
  display: flex;
  justify-content: space-between;
  flex-wrap: nowrap;
  gap: clamp(0.75rem, 4vw, 2.75rem);
  max-width: 53rem;
  margin: 1.5rem auto 0;
}

.filtros__botao {
  padding: 0.25rem 0;
  border: 0;
  background: transparent;
  color: #171717;
  cursor: pointer;
  font-family: 'Coming Soon', cursive;
  font-size: clamp(1rem, 2.3vw, 1.45rem);
  font-weight: 400;
  white-space: nowrap;
  transition: color 160ms ease;
}

.filtros__botao:hover {
  color: #f28ac4;
}

.filtros__botao--selecionado,
.filtros__botao--selecionado:hover {
  color: #f28ac4;
}

.filtros__botao:focus-visible {
  border-radius: 2px;
  outline: 2px solid #f28ac4;
  outline-offset: 4px;
}

@media (max-width: 560px) {
  .filtros {
    justify-content: flex-start;
    overflow-x: auto;
    gap: 1.5rem;
    padding: 0.25rem 0.25rem 0.5rem;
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
