const colors = document.querySelectorAll("li")
const button = document.querySelector("button")

button.addEventListener("click", () => {
    console.log('button pressed')
    colors.forEach((col) => {
        col.style.backgroundColor = genRandomColor()
    })
})

function genRandomColor() {
    let r = Math.floor(Math.random() * 255)
    let g = Math.floor(Math.random() * 255)
    let b = Math.floor(Math.random() * 255)

    return `rgb(${r}, ${g}, ${b})`
}