import { createRouter, createWebHashHistory } from 'vue-router';
import PaginaInicio from './pages/PaginaInicio.vue';
import PaginaLoja from './pages/PaginaEncomendas.vue';
import PaginaEncomendas from './pages/PaginaLoja.vue';
import PaginaEventos from './pages/PaginaFeedback.vue';
import PaginaFeedback from './pages/PaginaFeedback.vue';

const rotas = [
    { path: '/', component: PaginaInicio },
    { path: '/loja', component: PaginaLoja },
    { path: '/encomendas', component: PaginaEncomendas },
    { path: '/eventos', component: PaginaEventos },
    { path: '/feedback', component: PaginaFeedback }
];

export const router = createRouter({
    history: createWebHashHistory(),
    routes: rotas
});
