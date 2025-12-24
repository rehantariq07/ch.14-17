// // 1. Empty array - literal notation
// var studentNames1 = [];

// // 2. Empty array - constructor notation
// var studentNames2 = new Array();

// // 3. Strings array
// var strings = ["Ahmed", "Sara", "Ali"];

// // 4. Numbers array
// var numbers = [10, 25, 7, 100, 3];

// // 5. Boolean array
// var booleans = [true, false, true, true];

// // 6. Mixed array
// var mixed = ["Hello", 42, true, "World", 3.14, false];

// // 7. Mobile networks in Pakistan
// var networks = ["Jazz", "Telenor", "Ufone", "Zong"];
// document.write("<h3>7. Mobile Networks in Pakistan</h3>");
// document.write(networks.join(", ") + "<br><br>");

// // 8. Qualifications
// var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
// document.write("<h3>8. Qualifications:</h3><ol>");
// for (var i = 0; i < qualifications.length; i++) {
//     document.write("<li>" + qualifications[i] + "</li>");
// }
// document.write("</ol><br>");

// // 9. Top movies of 2015
// var movies = [];
// movies.push("Avengers: Age of Ultron");
// movies.push("Spectre");
// movies.push("Jurassic World");
// movies.push("Inside Out");

// document.write("<h3>9. Top movies of 2015</h3><ol>");
// for (var i = 0; i < movies.length; i++) {
//     document.write("<li>" + movies[i] + "</li>");
// }
// document.write("</ol>");
// document.write("Length of the array: " + movies.length + "<br><br>");

// // 10. Favorite cars
// var cars = ["Audi", "Volvo", "Ford", "Lamborghini"];
// document.write("<h3>10. Favorite Cars</h3>");
// document.write(cars.join(", ") + "<br><br>");
// document.write("First index of the array: 0<br>");
// document.write("Car at first index: " + cars[0] + "<br>");
// document.write("Last index of the array: " + (cars.length - 1) + "<br>");
// document.write("Car at last index: " + cars[cars.length - 1] + "<br><br>");

// // 11. Students scores & percentages
// var students = ["Michael", "John", "Tony"];
// var scores = [320, 230, 480];
// var totalMarks = 500;

// document.write("<h3>11. Student Scores</h3>");
// for (var i = 0; i < students.length; i++) {
//     var percentage = (scores[i] / totalMarks) * 100;
//     document.write("Score of " + students[i] + " is " + scores[i] +
//                    ". Percentage: " + percentage.toFixed(0) + "%<br>");
// }
// document.write("<br>");

// // 12. Colors array with all operations
// var colors = ["red", "green", "blue", "yellow"];
// document.write("<h3>12. Colors</h3>Original: " + colors.join(", ") + "<br><br>");

// // a
// var colorStart = prompt("Enter color to add at the beginning:");
// colors.unshift(colorStart);
// document.write("a) After add to beginning: " + colors.join(", ") + "<br>");

// // b
// var colorEnd = prompt("Enter color to add at the end:");
// colors.push(colorEnd);
// document.write("b) After add to end: " + colors.join(", ") + "<br>");

// // c
// colors.unshift("purple", "orange");
// document.write("c) After adding two more at beginning: " + colors.join(", ") + "<br>");

// // d
// colors.shift();
// document.write("d) After deleting first: " + colors.join(", ") + "<br>");

// // e
// colors.pop();
// document.write("e) After deleting last: " + colors.join(", ") + "<br>");

// // f
// var indexAdd = +prompt("At which index do you want to add a color?");
// var colorAdd = prompt("Enter color name:");
// colors.splice(indexAdd, 0, colorAdd);
// document.write("f) After adding at index " + indexAdd + ": " + colors.join(", ") + "<br>");

// // g
// var indexDel = +prompt("At which index do you want to start deleting?");
// var countDel = +prompt("How many colors to delete?");
// colors.splice(indexDel, countDel);
// document.write("g) After deleting from index " + indexDel + ": " + colors.join(", ") + "<br><br>");

// // 13. Sort scores ascending
// var studentScores = [320, 230, 480, 120];
// document.write("<h3>13. Scores Sorting</h3>");
// document.write("Scores of Students: " + studentScores.join(", ") + "<br>");
// studentScores.sort(function(a, b) { return a - b; });
// document.write("Ordered Scores: " + studentScores.join(", ") + "<br><br>");

// // 14. Sort fruits
// var fruits = ["strawberry", "apple", "orange", "banana"];
// document.write("<h3>14. Fruits</h3>");
// document.write("Fruits list:<br>" + fruits.join(", ") + "<br><br>");
// fruits.sort();
// document.write("Ordered fruits list:<br>" + fruits.join(", ") + "<br><br>");

// // 15. Selected cities
// var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// var selectedCities = cities.slice(2, 4);
// document.write("<h3>15. Cities</h3>");
// document.write("Cities list: " + cities.join(", ") + "<br>");
// document.write("Selected cities list: " + selectedCities.join(", ") + "<br><br>");

// // 16. Join to string
// var sentence = ["This", "is", "my", "cat"];
// document.write("<h3>16. Join</h3>");
// document.write("Array: " + sentence.join(", ") + "<br>");
// document.write("String: " + sentence.join(" ") + "<br><br>");

// // 17. FIFO (queue)
// var devices = [];
// devices.push("keyboard");
// devices.push("mouse");
// devices.push("printer");
// devices.push("monitor");

// document.write("<h3>17. FIFO</h3>");
// document.write("Devices: " + devices.join(",") + "<br>");
// document.write("Out: " + devices.shift() + "<br>");
// document.write("Out: " + devices.shift() + "<br>");
// document.write("Out: " + devices.shift() + "<br>");
// document.write("Out: " + devices.shift() + "<br><br>");

// // 18. LIFO (stack)
// var devices2 = ["keyboard", "mouse", "printer", "monitor"];
// document.write("<h3>18. LIFO</h3>");
// document.write("Devices: " + devices2.join(",") + "<br>");
// document.write("Out: " + devices2.pop() + "<br>");
// document.write("Out: " + devices2.pop() + "<br>");
// document.write("Out: " + devices2.pop() + "<br>");
// document.write("Out: " + devices2.pop() + "<br><br>");

// // 19. Dropdown of phone manufacturers
// var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
// document.write("<h3>19. Phone Manufacturers</h3>");
// document.write("<select>");
// for (var i = 0; i < phones.length; i++) {
//     document.write("<option>" + phones[i] + "</option>");
// }
// document.write("</select><br><br>");

// // 20. Empty multidimensional array
// var emptyMulti = [ [], [], [] ];

// // 21. Matrix
// var matrix = [
//     [0, 1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1]
// ];

// document.write("<h3>21. Matrix</h3>");
// for (var i = 0; i < matrix.length; i++) {
//     document.write(matrix[i].join(" ") + "<br>");
// }