<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans text-slate-800 dark:text-slate-200 flex flex-col">
    <!-- Navigation -->
    <Navigation :default-logo="route.meta.bannerLogo as string" />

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

  </div>
</template>

<script setup lang="ts">
import Navigation from './Navigation.vue';
import Banner from './Banner.vue';
import { useRoute } from 'vue-router';

const route = useRoute();
</script>