<template>
  <div class="relative w-full">
    <img
      src="/car-bg3.png"
      class="opacity-30 h-full w-full object-cover top-0 right-0 z-9 absolute"
    />
    <div class="flex flex-row-reverse w-full h-full justify-between p-22 gap-8">
      <div class="flex w-[40%] h-full items-center gap-6 z-99 flex-col">
        <img :src="car.img" class="w-full bg-white rounded-[20px]" />
        <h2
          class="text-5xl font-semibold bg-[#091025]/90 w-full text-center rounded-md p-6"
        >
          {{ car.name }}
        </h2>
      </div>
      <div
        class="w-[50%] h-full flex bg-[#091025]/85 rounded-md flex-col z-99 bg gap-12 items-center p-6"
      >
        <p>{{ car.desc }}</p>
        <span>price : $ {{ car.price }}</span>
        <div class="flex w-full justify-evenly">
          <div
            class="flex gap-4 text-2xl select-none items-center justify-center"
          >
            <span
              class="border-white cursor-pointer text-center w-10 h-10 border-2 rounded-[5px]"
              @click="count > 1 && count--"
              >-</span
            >
            <span>{{ count }}</span>
            <span
              class="border-white cursor-pointer text-center w-10 h-10 border-2 rounded-[5px]"
              @click="count++"
              >+</span
            >
          </div>

          <button
            @click="
              () => {
                addCar(car, count);
              }
            "
            class="px-8 py-2 border-gray-300 border-2 rounded-md active:bg-gray-300 cursor-pointer hover:scale-103 transition-all active:border-gray-800 active:text-black"
          >
            add car
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
let count = useState("count", () => 1);
const id = useRoute().params.carId;
const cars = await $fetch("/api/cars");
let car = cars.find((c) => parseInt(c.id) === parseInt(id));
if (!car) {
  throw createError({
    statusCode: 404,
    statusMessage: "cant find car with this id : " + id,
  });
}
</script>
