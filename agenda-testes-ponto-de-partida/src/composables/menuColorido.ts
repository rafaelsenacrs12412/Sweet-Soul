import { useRoute } from 'vue-router';

// Definimos o rosa como cor padrão ('rosa'), mas aceitamos 'azul' como opção
export function menuCor(cor: 'rosa' | 'azul' = 'rosa') {
  const route = useRoute();

  // Mapeamento das cores (Tailwind exige classes completas para funcionar no build)
  const temas = {
    rosa: {
      ativo: 'text-[#de73c4]',
      inativo: 'hover:text-[#de73c4]',
    },
    azul: {
      ativo: 'text-[#A7EFF1]',        // Troque pelo seu código hex se quiser, ex: 'text-[#007bff]'
      inativo: 'hover:text-[#A7EFF1]',
    },
  };

  const botaoSelecionado = (caminho: string) => {
    const ativo = route.path === caminho;
    const base = `font-['Indie_Flower'] transition-colors`;
    const temaEscolhido = temas[cor];

    return ativo
      ? `${base} ${temaEscolhido.ativo}`
      : `${base} ${temaEscolhido.inativo}`;
  };

  return { botaoSelecionado };
}
