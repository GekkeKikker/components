import PageOne from '@/views/PageOne.vue'
import PageThree from '@/views/PageThree.vue'
import PageTwo from '@/views/PageTwo.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/page-one',
      name: 'page-one',
      component: PageOne,
    },
    {
      path: '/page-two',
      name: 'page-two',
      component: PageTwo,
    },
    {
      path: '/page-three',
      name: 'page-three',
      component: PageThree,
    },
  ],
})

export default router
