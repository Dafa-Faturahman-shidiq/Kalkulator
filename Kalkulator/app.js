function appendValue(value) {
    document.getElementById("display").value += value; // berguna untuk menambahkan nilai dari tombol yang di klik
};

function clearDisplay() {
    document.getElementById("display").value = ""; // untuk menghapus content dilayar atau menghapus apa yang kita ketikn di layar
};

function calculate(){ // function calculate() ini untuk menghitung oprasi matematika di layar 
    const display = document.getElementById("display");
    try {
        display.value = eval(display.value); // fungsi eval ini untuk menghitung ekspresi
    } catch {
        display.value = "eror";
    }
}

