import { onUnmounted, ref } from 'vue';

export function useCarrossel(quantidade: number, intervalo: number) {
  const fotoAtual = ref(0);
  const timer = quantidade > 1 && intervalo > 0
    ? setInterval(() => {
        fotoAtual.value = (fotoAtual.value + 1) % quantidade;
      }, intervalo)
    : undefined;

  function irPara(indice: number) {
    if (Number.isInteger(indice) && indice >= 0 && indice < quantidade) {
      fotoAtual.value = indice;
    }
  }

  onUnmounted(() => {
    if (timer !== undefined) {
      clearInterval(timer);
    }
  });

  return { fotoAtual, irPara };
}
