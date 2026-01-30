import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import vcaLogo from '@/assets/vca-logo.png';

// Lazy load components
const HomePage = () => import('@/pages/HomePage.vue');
const LoginPage = () => import('@/pages/LoginPage.vue');
const StudentDashboard = () => import('@/pages/student/Dashboard.vue');
const AdminDashboard = () => import('@/pages/admin/Dashboard.vue');
const AdminImport = () => import('@/pages/admin/ImportData.vue');
const AdminReports = () => import('@/pages/admin/Reports.vue');
const PublicReports = () => import('@/pages/PublicReports.vue');

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: {
      bannerTitle: 'VENKAT CRICKET <br/> ACADEMY',
      bannerSubtitle: 'Experience the thrill of competition. Join the elite community of athletes and push beyond your limits.',
      bannerTag: 'Official Sports Portal',
      bannerLogo: vcaLogo,
      bannerVariant: 'hero'
    }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
    meta: {
      bannerTitle: 'Welcome Back',
      bannerSubtitle: 'Sign in to access your dashboard and manage your activities.',
      bannerTag: 'Authentication',
      bannerVariant: 'page'
    }
  },
  {
    path: '/reports',
    name: 'public-reports',
    component: PublicReports,
    meta: {
      requiresAuth: true,
      role: 'ADMIN',
      bannerTitle: 'Reports',
      bannerSubtitle: 'View the latest reports and statistics.',
      bannerTag: 'Reports',
      bannerVariant: 'page'
    }
  },
  {
    path: '/student/dashboard',
    name: 'student-dashboard',
    component: StudentDashboard,
    meta: { 
      requiresAuth: true, 
      role: 'STUDENT',
      bannerTitle: 'Student Dashboard',
      bannerSubtitle: 'Track your performance, view upcoming events, and manage your profile.',
      bannerTag: 'Student Portal',
      bannerVariant: 'page'
    }
  },
  {
    path: '/admin',
    component: () => import('@/components/layout/AdminLayout.vue'),
    meta: { requiresAuth: true, role: 'ADMIN' },
    children: [
      {
        path: 'dashboard',
        name: 'admin-dashboard',
        component: AdminDashboard
      },
      {
        path: 'import',
        name: 'admin-import',
        component: AdminImport
      },
      {
        path: 'reports',
        name: 'admin-reports',
        component: AdminReports
      }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login');
  } else if (to.meta.role && authStore.user?.role !== to.meta.role) {
    // Redirect to appropriate dashboard if logged in but wrong role, or just home
    if (authStore.isAdmin) next('/admin/dashboard');
    else if (authStore.isStudent) next('/student/dashboard');
    else next('/');
  } else {
    next();
  }
});

export default router;