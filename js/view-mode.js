const modeToggle = document.querySelector("[data-view-toggle]");
const archiveForm = document.querySelector("[data-archive-form]");
const archiveResult = document.querySelector("[data-archive-result]");

function setPhoneMode(enabled) {
    document.body.classList.toggle("phone-mode", enabled);
    document.body.classList.toggle("normal-mode", !enabled);
    if (modeToggle) {
        modeToggle.checked = enabled;
    }
    try {
        localStorage.setItem("willerton-phone-mode", enabled ? "1" : "0");
    } catch (error) {
        // Some embedded browsers can disable localStorage; the switch still works for the current page.
    }
}

let storedMode = null;
try {
    storedMode = localStorage.getItem("willerton-phone-mode");
} catch (error) {
    storedMode = null;
}
setPhoneMode(storedMode === null ? true : storedMode === "1");

if (modeToggle) {
    modeToggle.addEventListener("change", () => {
        setPhoneMode(modeToggle.checked);
    });
}

if (archiveForm && archiveResult) {
    archiveForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const year = Number(new FormData(archiveForm).get("year"));

        if (year === 1888) {
            archiveResult.innerHTML = "<strong>Странным образом в мае 1888 года появились записи о всплеске убийств, а последняя газета в этом году датируется 31 мая.</strong>";
        } else if (year === 1889) {
            archiveResult.innerHTML = "<strong>Странным образом газеты в этом году датируются только от 4 сентября 1889 года.</strong>";
        } else {
            archiveResult.textContent = "Ничего интересного, просто огромное количество повседневных новостей.";
        }
    });
}
