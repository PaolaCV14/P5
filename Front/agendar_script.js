document.addEventListener("DOMContentLoaded", () => {
  const calendar = document.getElementById("calendar");
  const confirmBtn = document.getElementById("confirmBtn");
  const timeSelect = document.getElementById("timeSelect");
  const confirmationMessage = document.getElementById("confirmationMessage");

  // Crear calendario simple para el mes actual
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const monthStart = new Date(year, month, 1);
  const monthEnd = new Date(year, month + 1, 0);
  const totalDays = monthEnd.getDate();

  const daysOfWeek = ["L", "M", "M", "J", "V", "S", "D"];
  daysOfWeek.forEach(day => {
    const dayHeader = document.createElement("div");
    dayHeader.textContent = day;
    dayHeader.classList.add("day-header");
    calendar.appendChild(dayHeader);
  });

  for (let day = 1; day <= totalDays; day++) {
    const dayElement = document.createElement("div");
    dayElement.classList.add("day");
    dayElement.textContent = day;
    calendar.appendChild(dayElement);

    dayElement.addEventListener("click", () => {
      document.querySelectorAll(".day").forEach(d => d.classList.remove("selected"));
      dayElement.classList.add("selected");
      selectedDate = new Date(year, month, day);
    });
  }

  let selectedDate = null;

  confirmBtn.addEventListener("click", () => {
    const selectedTime = timeSelect.value;
    if (!selectedDate || !selectedTime) {
      confirmationMessage.textContent = "Selecciona una fecha y hora antes de confirmar.";
      confirmationMessage.style.color = "red";
      return;
    }

    const formattedDate = selectedDate.toLocaleDateString("es-MX", { day: "2-digit", month: "long", year: "numeric" });
    confirmationMessage.style.color = "#0078d7";
    confirmationMessage.textContent = `✅ Cita agendada para el ${formattedDate} a las ${selectedTime}`;
  });
});
