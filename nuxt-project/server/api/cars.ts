import data from "../data/cars.json";
export default defineEventHandler(async (event) => {
  return data;
});
