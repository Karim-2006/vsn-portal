import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
const defaultLogo = 'https://image2url.com/r2/default/images/1772018784176-784a2c0f-e1bc-40df-a05f-4ca4d01705c3.png';

// Lazy load components
const HomePage = () => import('@/pages/HomePage.vue');
const LoginPage = () => import('@/pages/LoginPage.vue');
const StudentDashboard = () => import('@/pages/student/Dashboard.vue');
const AdminDashboard = () => import('@/pages/admin/Dashboard.vue');
const AdminReports = () => import('@/pages/admin/Reports.vue');
const AdminMatches = () => import('@/pages/admin/matches/MatchesList.vue');
const AdminMatchDetail = () => import('@/pages/admin/matches/MatchDetail.vue');
const MatchScoring = () => import('@/pages/admin/matches/ScoringInterface.vue');
const AdminStudents = () => import('@/pages/admin/Students.vue');
const AdminAttendance = () => import('@/pages/admin/Attendance.vue');
const AdminAnnouncements = () => import('@/pages/admin/Announcements.vue');
const PublicReports = () => import('@/pages/PublicReports.vue');
const MatchCenter = () => import('@/pages/public/MatchCenter.vue');
const PublicMatchDetail = () => import('@/pages/public/MatchDetail.vue');
const TournamentStats = () => import('@/pages/public/TournamentStats.vue');

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: {
      bannerTitle: 'SPORTS <br/> ACADEMY',
      bannerSubtitle: 'Experience the thrill of competition. Join the elite community of athletes and push beyond your limits.',
      bannerTag: 'Official Sports Portal',
      bannerLogo: defaultLogo,
      bannerVariant: 'hero'
    }
  },
  {
    path: '/matches',
    name: 'public-matches',
    component: MatchCenter,
    meta: {
      bannerTitle: 'Match Center',
      bannerSubtitle: 'Follow live scores and upcoming fixtures.',
      bannerTag: 'Tournament',
      bannerVariant: 'hero'
    }
  },
  {
    path: '/matches/:id',
    name: 'public-match-detail',
    component: PublicMatchDetail,
    meta: {
      bannerTitle: 'Match Details',
      bannerSubtitle: 'Full scorecard and match information.',
      bannerTag: 'Live Coverage',
      bannerVariant: 'page'
    }
  },
  {
    path: '/stats',
    name: 'public-stats',
    component: TournamentStats,
    meta: {
      bannerTitle: 'Tournament Stats',
      bannerSubtitle: 'Top performers and records.',
      bannerTag: 'Statistics',
      bannerVariant: 'page'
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
        path: 'reports',
        name: 'admin-reports',
        component: AdminReports
      },
      {
        path: 'matches',
        name: 'admin-matches',
        component: AdminMatches
      },
      {
        path: 'students',
        name: 'admin-students',
        component: AdminStudents
      },
      {
        path: 'matches/:id',
        name: 'admin-match-detail',
        component: AdminMatchDetail
      },
      {
        path: 'matches/:id/score',
        name: 'match-scoring',
        component: MatchScoring
      },
      {
        path: 'attendance',
        name: 'admin-attendance',
        component: AdminAttendance
      },
      {
        path: 'announcements',
        name: 'admin-announcements',
        component: AdminAnnouncements
      }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore();
  
  // Handle page reload: if we have a token but no user yet, initialize
  if (authStore.token && !authStore.user && authStore.isInitializing) {
    await authStore.initialize();
  }
  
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