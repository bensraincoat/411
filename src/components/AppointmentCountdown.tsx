import type { Appointment } from "../api";

export function AppointmentCountdown({
  appointment,
}: {
  appointment: Appointment;
}) {
  const today = new Date();

  const todayUTC = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const appointmentUTC = Date.parse(
    `${appointment.date}T00:00:00Z`
  );

  const days = Math.round(
    (appointmentUTC - todayUTC) / 86400000
  );

  if (!Number.isFinite(days) || days < 0) {
    return null;
  }

  if (appointment.status === "requested") {
    return (
      <p className="appointment-pending">
        Awaiting clinic confirmation.
      </p>
    );
  }

  if (appointment.status !== "confirmed") {
    return null;
  }

  return (
    <div className="appointment-countdown">
      <div className="appointment-countdown-number">
        <strong>{days === 0 ? "Today" : days}</strong>

        {days > 0 && (
          <span>
            {days === 1 ? "DAY TO GO" : "DAYS TO GO"}
          </span>
        )}
      </div>

      <div className="appointment-countdown-text">
        <strong>
          {days === 0
            ? "Your appointment is today!"
            : days === 1
              ? "See you tomorrow!"
              : "Your appointment is coming up!"}
        </strong>

        <small>
          We look forward to your visit.
        </small>
      </div>
    </div>
  );
}