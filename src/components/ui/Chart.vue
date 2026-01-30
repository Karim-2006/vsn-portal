<script setup lang="ts">
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  ArcElement,
  Filler
} from 'chart.js';
import { Bar, Line, Doughnut } from 'vue-chartjs';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

defineProps<{
  type: 'bar' | 'line' | 'doughnut';
  data: any;
  options?: any;
}>();
</script>

<template>
  <div class="w-full h-full min-h-[300px]">
    <Bar v-if="type === 'bar'" :data="data" :options="options" />
    <Line v-if="type === 'line'" :data="data" :options="options" />
    <Doughnut v-if="type === 'doughnut'" :data="data" :options="options" />
  </div>
</template>
