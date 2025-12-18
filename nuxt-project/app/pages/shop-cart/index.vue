<template>
  <div class="z-9 flex relative">
    <img
      src="/car-bg2.png"
      class="opacity-50 h-full w-full object-cover -z-1 absolute top-0"
    />
    <div class="p-10 flex w-[35%]" v-for="(car, index) in shopCart" :key="index">
      <div
        class="w-full h-110 relative bg-[#222e4d] flex justify-start gap-4 p-6 items-center flex-col rounded-md"
      >
        <img
          @click="
            () => {
              deleteCar(car);
              shopCart.splice(index, 1);
            }
          "
          class="w-8 cursor-pointer h-8 absolute right-9 top-9 border-red-800 border-2 rounded-full p-0.5"
          src="/delete.png"
        />
        <img
          class="h-40 w-full object-contain bg-white rounded-md"
          :src="car.img"
        />
        <span class="text-2xl font-semibold">{{ car.name }}</span>
        <span class="mt-6">number : {{ car.number }}</span>
        <span>cost : $ {{ parseInt(car.number) * parseInt(car.price) }}</span>
        <button
          class="px-8 py-2 mt-4 border-gray-300 border-2 rounded-md active:bg-gray-300 cursor-pointer hover:scale-103 transition-all active:border-gray-800 active:text-black"
        >
          buy
        </button>
      </div>
    </div>
  </div>
</template>
<script setup>
const shopCart = useState("shopCart", () => []);
onMounted(() => {
  const saved = localStorage.getItem("shopCart");
  if (saved) {
    shopCart.value = JSON.parse(saved);
  }
});
</script>
