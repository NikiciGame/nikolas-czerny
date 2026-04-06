const infoSections = document.querySelectorAll(".info-section");

infoSections.forEach((section) => {
    const trigger = section.querySelector(".close-info");
    const toggle = section.querySelector(".info-toggle");

    function openSection() {
    infoSections.forEach((item) => {
    if (item !== section) {
    item.classList.remove("is-open");
    const otherToggle = item.querySelector(".info-toggle");
    if (otherToggle) otherToggle.setAttribute("aria-expanded", "false");
}
});

    section.classList.add("is-open");
    if (toggle) toggle.setAttribute("aria-expanded", "true");
}

    function closeSection() {
    section.classList.remove("is-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
}

    trigger.addEventListener("click", () => {
    const isOpen = section.classList.contains("is-open");
    if (isOpen) {
        closeSection();
    } else {
        openSection();
    }
});
});

document.addEventListener("DOMContentLoaded", () => {
    const serviceType = document.getElementById("serviceType");
    const newWebFields = document.getElementById("newWebFields");
    const webFixFields = document.getElementById("webFixFields");

    function updateConditionalFields() {
        if (!serviceType || !newWebFields || !webFixFields) return;

        const value = serviceType.value;
        newWebFields.hidden = value !== "new-web";
        webFixFields.hidden = value !== "web-fix";
    }

    if (serviceType) {
        serviceType.addEventListener("change", updateConditionalFields);
        updateConditionalFields();
    }

    const form = document.getElementById("contactForm");
    const statusBox = document.getElementById("formStatus");

    if (!form) return;

    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (statusBox) {
            statusBox.hidden = true;
            statusBox.textContent = "";
            statusBox.className = "form-status";
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Odesílám...";
        }

        try {
            const formData = new FormData(form);

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const result = await response.json();
            console.log(result);

            if (result.success) {
                if (statusBox) {
                    statusBox.hidden = false;
                    statusBox.classList.add("is-success");
                    statusBox.textContent = "Díky, zpráva byla odeslaná. Ozvu se ti zpátky.";
                }

                form.reset();
                updateConditionalFields();
            } else {
                if (statusBox) {
                    statusBox.hidden = false;
                    statusBox.classList.add("is-error");
                    statusBox.textContent = result.message || "Něco se nepovedlo. Zkus to prosím znovu.";
                }
            }
        } catch (error) {
            console.error(error);

            if (statusBox) {
                statusBox.hidden = false;
                statusBox.classList.add("is-error");
                statusBox.textContent = "Nepodařilo se odeslat formulář. Zkus to prosím později.";
            }
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Odeslat poptávku";
            }
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const copyButtons = document.querySelectorAll(".copy-btn");

    copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
    const text = btn.dataset.copy;
    if (!text) return;

    try {
    await navigator.clipboard.writeText(text);

    const originalLabel = btn.querySelector(".contact-chip-label");
    const originalText = originalLabel.textContent;

    btn.classList.add("copied");
    originalLabel.textContent = "Zkopírováno";

    setTimeout(() => {
    btn.classList.remove("copied");
    originalLabel.textContent = originalText;
}, 1400);
} catch (err) {
    console.error("Copy failed:", err);
}
});
});
});