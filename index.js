// const { Children } = require("react")
const colorForm = document.getElementById('color-form')
const colorContainer = document.getElementById('color-container')

colorForm.addEventListener('submit', (e) => {
    e.preventDefault()
    const color = document.getElementById('seed-color').value.slice(1)
    const mode = document.getElementById('mode').value
    console.log(color, mode)

    fetch(`https://www.thecolorapi.com/scheme?hex=${color}&mode=${mode}`, { method: 'GET' })
        .then(response => response.json())
        .then(resObj => {
            let colorContainerHtml = ''
            resObj.colors.forEach( (color) => {
                const div = `
                    <div class="children">
                        <div class='box' style="background-color: ${color.hex.value};"></div>
                        <p>${color.hex.value}</p>
                    </div>
                `
                colorContainerHtml += div
            });
            colorContainer.innerHTML = colorContainerHtml
        })

})

