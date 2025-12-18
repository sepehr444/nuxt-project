export function deleteCar(car) {
  function getShopCart() {
    return JSON.parse(localStorage.getItem("shopCart"));
  }

  let newShopCart = getShopCart().filter(
    (cart) => parseInt(cart.id) !== parseInt(car.id)
  );
  localStorage.setItem("shopCart", JSON.stringify(newShopCart));
}
