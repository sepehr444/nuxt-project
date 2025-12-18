
<template>
  <div
    class="bg-[#02091a] select-none w-screen h-screen text-white gap-4 flex flex-col justify-center items-center"
  >
    <h1 class="text-[50px] font-bold">{{ error.statusCode }}</h1>
    <p class="text-[16px]">{{ error.statusMessage }}</p>
    <button class="cursor-pointer py-2 px-4 hover:scale-[1.02] focus:bg-gray-100 focus:text-black border-white border-2 rounded-sm  mt-8" @click="handleError">Back Home</button>
  </div>
</template>
<script setup>
let error = useError();
function handleError() {
 clearError({ redirect: "/" });
}
</script>