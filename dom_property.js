// Truy cập nội dung của 1 phần tử
const heading1Element = document.querySelector("#heading-1");
const heading2Element = document.querySelector("#heading-2");
const heading3Element = document.querySelector("#heading-3");
const heading4Element = document.querySelector("#heading-4");
const contentElement = document.querySelector("#content");
const boxElement = document.querySelector("#box");
const bodyElement = document.body;

console.log("innerHTML: " , headingElement.innerHTML);

console.log("innerText: " , headingElement.innerText);

console.log("textContent: " , headingElement.textContent);


// Thay đổi nội dung của 1 phần tử 
heading2Element.textContent = "Tiêu đề 2 đã thay đổi";

heading3Element.innerText= "Tiêu đề 3 đã thay đổi";

heading4Element.innerHTML= "<u>Thẻ gạch chân</u>";

// Thay đổi style của 1 phần tử
contentElement.style.color = "red";
contentElement.style.fontSize = "40px";
contentElement.style.fontWeight= "700";

// Thêm class vào trong phần tử HTML
boxElement.class.add("box");

// Xoá class khỏi phần tử html
boxElement.classlist.remove("box-1");

// Tạo phần tử bằng JS
const divElement = document.createElement("div");
divElement.textContent = "Thẻ div được tạo";
divElement.style.color = "red";

// Toạ thuộc tính (attribute) cho thẻ
divElement.getAttribute("id", "div-1")
divElement.getAttribute("class", "div-1")
divElement.getTribute("data-set", "ngocle")

// Lấy ra thuộc tính của thẻ
console.log("id:" , divElement.getAttribute("id"));
console.log("data-set:" , divElement.getTribute("ngocle"));


// Gán phần tử vào giao diện 
bodyElement.append(divElement);

