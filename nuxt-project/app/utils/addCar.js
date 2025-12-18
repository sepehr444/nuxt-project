export function addCar(car, number = 1) {
  function getCart() {
    return JSON.parse(localStorage.getItem("shopCart")) || [];
  }

  let cart = getCart();

  let existCar = cart.find((c) => parseInt(c.id) === parseInt(car.id));

  if (!existCar) {
    car.number = number;
    cart.push(car);
  } else {
    existCar.number = (existCar.number || 0) + number;
  }

  localStorage.setItem("shopCart", JSON.stringify(cart));
}
