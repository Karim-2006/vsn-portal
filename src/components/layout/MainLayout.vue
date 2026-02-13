<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans text-slate-800 dark:text-slate-200 flex flex-col">
    <!-- Navigation -->
    <Navigation />

    <!-- Banner -->
    <Banner 
      :title="route.meta.bannerTitle as string" 
      :subtitle="route.meta.bannerSubtitle as string"
      :tag="route.meta.bannerTag as string"
      :logo="route.meta.bannerLogo as string"
      :variant="route.meta.bannerVariant as string || 'hero'"
    />

    <!-- Main Content -->
    <main class="flex-grow">
      <div class="container mx-auto px-4 py-8 md:py-12">
        <!-- Breadcrumbs -->
        <nav class="flex mb-8 text-sm text-gray-500" aria-label="Breadcrumb">
          <ol class="inline-flex items-center space-x-1 md:space-x-3">
            <li class="inline-flex items-center">
              <router-link to="/" class="inline-flex items-center hover:text-sports-secondary transition-colors">
                <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
                Home
              </router-link>
            </li>
            <li v-if="route.path !== '/'" aria-current="page">
              <div class="flex items-center">
                <svg class="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path></svg>
                <span class="ml-1 md:ml-2 font-medium text-gray-400 dark:text-gray-500">{{ route.name?.toString().replace('-', ' ') }}</span>
              </div>
            </li>
          </ol>
        </nav>

        <!-- Grid Layout for Content -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div class="col-span-1 md:col-span-12">
             <slot></slot>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-sports-primary text-white pt-16 pb-8">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div class="col-span-1 md:col-span-1">
             <div class="flex items-center space-x-3 mb-6">
                <img 
                  :src="vcaLogo" 
                  alt="Venkat Cricket Academy Logo" 
                  class="h-10 w-auto object-contain bg-white/10 rounded-full p-1"
                />
                <div class="flex flex-col">
                  <span class="font-display font-bold text-lg tracking-wider leading-tight">VENKAT</span>
                  <span class="font-display font-bold text-xs tracking-wider text-sports-accent">CRICKET ACADEMY</span>
                </div>
              </div>
              <p class="text-gray-400 text-sm leading-relaxed">
                Empowering athletes and teams with cutting-edge tools for performance tracking and event management.
              </p>
          </div>
          <div>
            <h4 class="text-lg font-display font-bold mb-6 text-white uppercase tracking-wider">Newsletter</h4>
            <p class="text-gray-400 text-sm mb-4">Subscribe for the latest updates and highlights.</p>
            <div class="flex">
              <input type="email" placeholder="Your email" class="bg-slate-800 text-white px-4 py-2 rounded-l focus:outline-none focus:ring-1 focus:ring-sports-accent w-full" />
              <Button 
                variant="accent" 
                class="!rounded-l-none !rounded-r !px-4 !py-2 !shadow-none" 
                aria-label="Subscribe"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Button>
            </div>
          </div>
        </div>
        <div class="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p class="text-gray-500 text-sm">&copy; 2024 Venkat Cricket Academy. All rights reserved.</p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <a href="#" class="text-gray-500 hover:text-white transition-colors"><span class="sr-only">Facebook</span>FB</a>
            <a href="#" class="text-gray-500 hover:text-white transition-colors"><span class="sr-only">Twitter</span>TW</a>
            <a href="#" class="text-gray-500 hover:text-white transition-colors"><span class="sr-only">Instagram</span>IG</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import Navigation from './Navigation.vue';
import Banner from './Banner.vue';
import Button from '../ui/Button.vue';
import { useRoute } from 'vue-router';
import vcaLogo from '@/assets/vca-logo.png';

const route = useRoute();
</script>