<template>
  <div
    @click="openCarCart"
    class="bg-[#141e39] w-[35%] cursor-pointer h-120 flex flex-col gap-6 p-5 items-center rounded-md"
  >
    <img
      class="rounded-md w-[80%] h-50 object-contain bg-white object-center"
      :src="car.img"
    />
    <div class="flex gap-4 justify-between w-full px-9 items-center">
      <span class="font-sans text-2xl font-semibold">{{ car.name }}</span>
      <span class="text-[16px] font-normal">$ {{ car.price }}</span>
    </div>

    <p class="text-center text-ellipsis w-full h-25 overflow-auto p-2">
      {{ car.desc }}
    </p>
  </div>
</template>
<script setup>
let { car } = useAttrs();
let route = useRoute();
async function openCarCart() {
  navigateTo("/cars/" + car.id);
}
</script>