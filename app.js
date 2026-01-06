
var btn =document.getElementById("container")
var love =document.querySelector("i")
btn.addEventListener("click",function() {
    love.style.transform="translate(-50%,-50%) scale(1)"
    love.style.color=" #e63946"
    love.style.opacity=0.9;
    setTimeout(() => {
        love.style.opacity=0;
    }, 1000);
    setTimeout(() => {
          love.style.transform="translate(-50%,-50%) scale(0)"
    }, 2000);
}
)
