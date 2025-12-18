<template>
  <div class="z-999 h-full relative " v-if="cars.length > 0">
    <img
      src="/car-bg3.png"
      class="opacity-30 h-full w-full object-cover -z-1 absolute"
    />
    <div class="flex z-999 flex-row justify-center flex-wrap p-4 gap-10">
      <carContainer :car="car" v-for="(car, index) in cars" :key="index" />
    </div>
  </div>
  <div
    class="flex z-999 flex-col justify-center gap-8 items-center w-full"
    v-else
  >
    <img class="w-50" src="/no-item.png" />
    <h2 class="text-[40px] font-semibold font-sans mb-40">
      Sorry shop is out of car!
    </h2>
  </div>
</template>
<script setup>
let cars = [];
const data = await $fetch("/api/cars");
if (data.length > 0) {
  cars = data;
}
</script>