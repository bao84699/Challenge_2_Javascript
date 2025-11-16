const foods = ["Bún bò", "Cơm tấm", "Gà rán", "Mì cay", "Phở"];
function getRandomFood() {
    return foods[Math.floor(Math.random() * 5)];
}
document.getElementById("ketqua").textContent = getRandomFood();


// Sau khi bấm vào nút "gợi ý món ăn khác"
document.getElementById("button").addEventListener("click", function() {
    document.getElementById("ketqua").textContent = getRandomFood();
});