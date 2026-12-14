<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Produto } from '../produtos';

const props = defineProps<{
  produto: Produto;
}>();

const imagemIndisponivel = ref(false);

watch(
  () => props.produto.foto,
  () => {
    imagemIndisponivel.value = false;
  },
);

const formatarPreco = (preco: number) =>
  preco.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
</script>

<template>
  <article class="cartao-produto">
    <div
      v-if="imagemIndisponivel"
      class="cartao-produto__foto cartao-produto__foto--indisponivel"
      role="img"
      :aria-label="`Foto indisponível: ${produto.nome}`"
    >
      Foto indisponível
    </div>
    <img
      v-else
      class="cartao-produto__foto"
      :src="produto.foto"
      :alt="produto.nome"
      loading="lazy"
      @error="imagemIndisponivel = true"
    />

    <div class="cartao-produto__conteudo">
      <h2 class="cartao-produto__nome">{{ produto.nome }}</h2>

      <p v-if="produto.descricao" class="cartao-produto__descricao">
        {{ produto.descricao }}
      </p>

      <ul v-if="produto.tamanhos?.length" class="cartao-produto__tamanhos">
        <li
          v-for="tamanho in produto.tamanhos"
          :key="tamanho.nome"
          class="cartao-produto__tamanho"
        >
          <span>
            {{ tamanho.nome }}
            <template v-if="tamanho.fatias">
              ({{ tamanho.fatias }} fatias)
            </template>
          </span>
          <strong>{{ formatarPreco(tamanho.preco) }}</strong>
        </li>
      </ul>

      <p v-else-if="produto.preco !== null" class="cartao-produto__preco">
        {{ formatarPreco(produto.preco) }}
      </p>
      <p v-else class="cartao-produto__preco cartao-produto__preco--consulta">
        Consulte os valores
      </p>

      <p v-if="produto.observacao" class="cartao-produto__observacao">
        {{ produto.observacao }}
      </p>
    </div>
  </article>
</template>

<style scoped>
.cartao-produto {
  overflow: hidden;
  border: 1px solid #ead8d6;
  border-radius: 1rem;
  background: #fff8f4;
  box-shadow: 0 0.25rem 0.75rem rgb(87 42 57 / 10%);
  color: #49363a;
}

.cartao-produto__foto {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: #f5e9e3;
}

.cartao-produto__foto--indisponivel {
  display: grid;
  place-items: center;
  color: #8e737b;
  font-size: 0.85rem;
}

.cartao-produto__conteudo {
  padding: 0.85rem;
}

.cartao-produto__nome {
  margin: 0 0 0.4rem;
  color: #a63d70;
  font-size: 1.05rem;
  line-height: 1.3;
}

.cartao-produto__descricao,
.cartao-produto__observacao {
  margin: 0.4rem 0;
  font-size: 0.85rem;
  line-height: 1.45;
}

.cartao-produto__tamanhos {
  display: grid;
  gap: 0.35rem;
  margin: 0.7rem 0 0;
  padding: 0;
  list-style: none;
  font-size: 0.82rem;
}

.cartao-produto__tamanho {
  display: flex;
  justify-content: space-between;
  gap: 0.6rem;
}

.cartao-produto__tamanho strong,
.cartao-produto__preco {
  color: #a63d70;
  font-weight: 700;
}

.cartao-produto__preco {
  margin: 0.65rem 0 0;
}

.cartao-produto__preco--consulta {
  font-size: 0.85rem;
  font-weight: 600;
}

.cartao-produto__observacao {
  border-top: 1px solid #ead8d6;
  padding-top: 0.55rem;
  color: #6a565a;
  font-size: 0.78rem;
}
</style>