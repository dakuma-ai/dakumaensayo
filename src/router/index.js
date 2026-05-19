import { createRouter, createWebHistory } from 'vue-router'
import HomePageComponent from '../app/shared/presentation/pages/home-page.component.vue'
import PageNotFoundComponent from '../app/shared/presentation/pages/page-not-found.component.vue'
import { nursingRoutes } from '../app/nursing/presentation/nursing.routes'

const routes = [
    {
        path: '/',
        redirect: '/home'
    },
    {
        path: '/home',
        name: 'home',
        component: HomePageComponent
    },
    ...nursingRoutes,
    {
        path: '/:pathMatch(.*)*',
        name: 'page-not-found',
        component: PageNotFoundComponent
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router