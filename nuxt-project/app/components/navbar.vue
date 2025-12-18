<template>
  <nav
    class="flex flex-row-reverse text-[16px] z-9999 opacity-95 sticky top-0 gap-6 items-center text-white w-full bg-[#020715] py-4 px-8"
  >
    <div class="flex justify-end">
      <NuxtLink
        to="/"
        class="font-bold border-l px-6 border-white text-[22px] cursor-pointer"
        >Home</NuxtLink
      >
    </div>
    <div class="">
      <NuxtLink to="/cars">Cars List</NuxtLink>
    </div>
    <div class="">
      <NuxtLink to="/shop-cart">Shoping Cart</NuxtLink>
    </div>
  </nav>
</template>
