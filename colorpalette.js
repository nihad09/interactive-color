 let colorHistory = [];

        function changeColor(colorCode, colorName) {
            document.body.style.backgroundColor = colorCode;
            document.getElementById("current-color").textContent = "Current Color: " + colorName;
            document.getElementById("current-color").style.backgroundColor = colorCode;
            addToHistory(colorCode);
        }

        function updateRGBDisplay() {
            const red = document.getElementById("red-slider").value;
            const green = document.getElementById("green-slider").value;
            const blue = document.getElementById("blue-slider").value;

            document.getElementById("red-value").textContent = red;
            document.getElementById("green-value").textContent = green;
            document.getElementById("blue-value").textContent = blue;

            const rgb = `RGB(${red}, ${green}, ${blue})`;
            document.getElementById("rgb-display").textContent = rgb;
            document.getElementById("rgb-display").style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
        }

        function applyCustomColor() {
            const r = document.getElementById("red-slider").value;
            const g = document.getElementById("green-slider").value;
            const b = document.getElementById("blue-slider").value;
            const rgbColor = `rgb(${r}, ${g}, ${b})`;
            document.body.style.backgroundColor = rgbColor;
            document.getElementById("current-color").textContent = `Current Color: Custom (${r}, ${g}, ${b})`;
            document.getElementById("current-color").style.backgroundColor = rgbColor;
            addToHistory(rgbColor);
        }

        function resetColor() {
            document.body.style.backgroundColor = "white";
            document.getElementById("current-color").textContent = "Current Color: Default White";
            document.getElementById("current-color").style.backgroundColor = "white";
            document.getElementById("red-slider").value = 128;
            document.getElementById("green-slider").value = 128;
            document.getElementById("blue-slider").value = 128;
            updateRGBDisplay();
        }

        function randomColor() {
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);
            const rgbColor = `rgb(${r}, ${g}, ${b})`;
            document.body.style.backgroundColor = rgbColor;
            document.getElementById("current-color").textContent = `Current Color: Random (${r}, ${g}, ${b})`;
            document.getElementById("current-color").style.backgroundColor = rgbColor;
            addToHistory(rgbColor);
        }

        function addToHistory(colorCode) {
            if (!colorHistory.includes(colorCode)) {
                colorHistory.unshift(colorCode);
                if (colorHistory.length > 5) colorHistory.pop();
            }

            const historyList = document.getElementById("history-list");
            historyList.innerHTML = '';

            colorHistory.forEach(color => {
                const div = document.createElement("div");
                div.className = "history-color";
                div.style.backgroundColor = color;
                div.title = color;
                div.onclick = () => changeColor(color, "History Color");
                historyList.appendChild(div);
            });
        }

        document.getElementById("red-slider").addEventListener("input", updateRGBDisplay);
        document.getElementById("green-slider").addEventListener("input", updateRGBDisplay);
        document.getElementById("blue-slider").addEventListener("input", updateRGBDisplay);

        updateRGBDisplay();