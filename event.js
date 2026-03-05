// Cách 1
const handleClick = () => {
    console.log("Clicked");
};

const btnElement = document.querySelector("#btn");

// Cách 2
btnElement.onclick = () => {
    console.log("Clicked me");
};

// Cách 3
btnElement.addEventListener("click",() =>{
console.log("Clicked me 1");
});

// event là tham số không bắt buộc của hàm trong sự kiện
// trả về thông tin của sự kiện
inputElement.addEventListener("input", (event) => {
console.log("Changing...", event.taget.value);
});