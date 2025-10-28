const button = document.getElementById("submit-btn");

button.addEventListener("click", function() {
    const nama = document.getElementById("NL").value;
    const semester = document.getElementById("SMS").value;
    const prodi = document.getElementById("PS").value;

    console.log("=== Data Input Mahasiswa ===");
    console.log("Nama:", nama);
    console.log("Semester:", semester);
    console.log("Program Studi:", prodi);

});
