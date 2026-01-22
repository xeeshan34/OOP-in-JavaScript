// const circle = {
//   radius: 1,
//   location: {
//     x: 1,
//     y: 1,
//   },
//   draw: function () {
//     console.log("Draw");
//   },
// };

// circle.draw();

// Factory Function
// function createCircle(radius) {
//   return {
//     radius,
//     draw: function () {
//       console.log("Draw in factory function");
//     },
//   };
// }

// const circle = createCircle(1);
// circle.draw();

// Constructor Function
// function Circle(radius) {
//   this.radius = radius;
//   this.draw = function () {
//     console.log("Draw in constructor function");
//   };
// }

// const another = new Circle(1);
// another.draw();

// let obj = { value: 10 };

// function increment(obj) {
//   obj.value++;
// }

// increment(obj);
// console.log(obj);

// function Circle(radius) {
//   this.radius = radius;
//   let defaultLocation = { x: 0, y: 0 };

//   let computeOptimumLocation = function (factor) {
//     // somelogic
//   };

//   this.draw = function () {
//     computeOptimumLocation(0.1);
//     console.log("draw");
//   };
// }

// function StopWatch() {
//   let startTime,
//     endTime = 0;
//   this.start = function () {
//     if (startTime) throw new Error("Stopwatch has already started.");
//     startTime = Date.now();
//   };

//   this.stop = function () {
//     if (!startTime) throw new Error("Stopwatch is not started.");
//     endTime = Date.now();
//   };

//   this.duration = startTime && endTime ? (endTime - startTime) / 1000 : 0;
// }

// const sw = new StopWatch();
