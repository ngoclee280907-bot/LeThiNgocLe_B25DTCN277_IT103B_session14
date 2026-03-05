// các cách để lấy ra phần tử trong DOM
const heading1Element = document.getElementById("heading-1");

// Lấy ra danh sách các phần tử theo tên thẻ
const paragraphElement = document.getElementsByTagName("p");
console.log("paragraphElement", paragraphElement);

// Lấy ra danh sách các phần tử theo tên class
const heading2Elements = document.getElementsByClassName("heading-2");
console.log("heading2Elements", heading2Elements);

// Lấy ra phần tử theo selector
const heading3Element = document.querySelector(".heading-3");
console.log("heading3Element", heading3Element);

// Lấy ra tất cả phần tử theo selector
const allHeading3Elements = document.querySelectorAll(".heading-3");
console.log("allHeading3Elements", allHeading3Elements);

// Lấy ra các input type có name = gender
const allCheckboxGender = document.querySelectorAll('input[name="gender"]');
allCheckboxGender.forEach((gender) => {
    console.log("gender", gender);
});