// min height chake
allManHeight = [60, 56, 48, 65, 76, 67, 54, 59, 53];
function minHeight(numbers) {
  let min = numbers[0];
  for (num of numbers) {
    if (num < min) {
      min = num;
    }
  }
  return min;
}
const result = minHeight(allManHeight);
console.log(result);
