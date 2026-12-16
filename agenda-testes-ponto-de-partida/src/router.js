import { createRouter, createWebHashHistory } from 'vue-router';
import PaginaLoja from './pages/PaginaLoja.vue';
import PaginaEncomendas from './pages/PaginaEncomendas.vue';
import PaginaEventos from './pages/PaginaEventos.vue';
import PaginaFeedback from './pages/PaginaFeedback.vue';

const rotas = [
    { path: '/', redirect: '/loja' },
    { path: '/loja', component: PaginaLoja },
    { path: '/encomendas', component: PaginaEncomendas },
    { path: '/eventos', component: PaginaEventos },
    { path: '/feedback', component: PaginaFeedback }
];

export const router = createRouter({
    history: createWebHashHistory(),
    routes: rotas
});
