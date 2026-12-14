import { createRouter, createWebHashHistory } from 'vue-router';
import PaginaLoja from './pages/PaginaLoja.vue';
import PaginaEventos from './pages/PaginaEventos.vue';
import PaginaEncomendas from './pages/PaginaEncomendas.vue';
import PaginaFeedback from './pages/PaginaFeedback.vue';

const rotas = [
    { path: '/', redirect: '/loja' },
    { path: '/loja', component: PaginaLoja },
    { path: '/eventos', component: PaginaEventos },
    { path: '/encomendas', component: PaginaEncomendas },
    { path: '/feedback', component: PaginaFeedback },
];

export const router = createRouter({
    history: createWebHashHistory(),
    routes: rotas
});
