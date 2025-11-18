const sang = ["Bún bò", "Cơm tấm", "Bánh Mì", "Mì Quảng", "Hamberger","Bánh canh", "Bánh cuốn Tây Sơn", "Bánh xèo Bình Định"];
const trua = ["Bún Mọc", "Cơm gà xối mỡ", "Bún bò Huế", "Cơm chiên dương châu", "Cơm + Thịt rim khóm + Canh mướp", "Cơm + Trứng sốt cà chua + Canh bí đỏ"];
const toi = ["Bún riêu", "Cơm trứng", "Bánh cuốn", "Mì cay", "Phở"];


function getRandomFoodSang() {
    return sang[Math.floor(Math.random() * 8)];
}
function getRandomFoodTrua() {
    return trua[Math.floor(Math.random() * 6)];
}
function getRandomFoodToi() {
    return toi[Math.floor(Math.random() * 5)];
}

let now = new Date();
let hours = now.getHours();
let greeting;
if (hours < 12) {
    document.body.style.backgroundColor = "#ffffff";
    document.getElementById("ketqua").textContent = getRandomFoodSang();
    document.getElementById("button").addEventListener("click", function() {
    document.getElementById("ketqua").textContent = getRandomFoodSang(); });
} else if (hours < 18) {
    document.body.style.backgroundColor = "#f68d4b";
    document.body.style.color = "#ffffff";
    document.getElementById("ketqua").textContent = getRandomFoodTrua();
    document.getElementById("button").addEventListener("click", function() {
    document.getElementById("ketqua").textContent = getRandomFoodTrua(); });
} else {
    document.body.style.backgroundColor = "#2e3d76";
    document.body.style.color = "#ffffff";
    document.getElementById("ketqua").textContent = getRandomFoodToi();
    document.getElementById("button").addEventListener("click", function() {
    document.getElementById("ketqua").textContent = getRandomFoodToi(); });
}