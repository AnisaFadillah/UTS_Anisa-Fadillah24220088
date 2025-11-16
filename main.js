function resetHome() { 
    document.getElementById("welcomeTitle").innerText =
        "Selamat Datang, Nama Mahasiswa Kelas SI-3X";
    document.querySelectorAll(".sidebar li").forEach(item => {
        item.style.backgroundColor = "";
        item.style.color = "white";
    });
    document.querySelectorAll(".card").forEach(card => {
        card.style.backgroundColor = "white";
    });
    document.getElementById("lampiranSection").style.backgroundColor = "#eaf3ff";
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "auto" });
}

function scrollToElement(el) {
    window.scrollTo({
        top: el.offsetTop - 20,
        behavior: "auto"
    });
}

document.getElementById("homeBtn").onclick = function () {
    resetHome();
    scrollToTop();
};

document.getElementById("mahasiswaBtn").onclick = function () {
    resetHome();
    document.getElementById("welcomeTitle").innerText =
        "Selamat Datang, Anisa Fadillah Kelas SI-3X";
    scrollToTop();
};

document.getElementById("kelasBtn").onclick = function () {
    resetHome();
    document.getElementById("welcomeTitle").innerText =
        "Selamat Datang, Anisa Fadillah Kelas SI-3F";
    scrollToElement(document.getElementById("progresCard"));
};

document.getElementById("aktifitasBtn").onclick = function () {
    resetHome();
    let prog = document.getElementById("progresCard");
    let akt = document.getElementById("aktifitasCard");
    prog.style.backgroundColor = "#729ce0ff";
    akt.style.backgroundColor = "#729ce0ff";
    scrollToElement(akt);
};

document.getElementById("statistikBtn").onclick = function () {
    resetHome();
    let card = document.getElementById("statistikCard");
    card.style.backgroundColor = "#729ce0ff";
    scrollToElement(card);
};

document.getElementById("dokumenBtn").onclick = function () {
    resetHome();
    this.style.backgroundColor = "#4a90e2";
    let lamp = document.getElementById("lampiranSection");
    lamp.style.backgroundColor = "#729ce0ff";
    window.scrollTo({
        top: lamp.offsetTop - 70,
        behavior: "auto"
    });
};