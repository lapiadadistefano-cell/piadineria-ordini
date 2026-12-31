// Temporary lunch hours for 24 December 2026 through 7 January 2027 (Europe/Rome).
const HOLIDAY_HOURS = (() => {
  const start = "2026-12-24";
  const end = "2027-01-07";
  const closedDates = new Set(["2026-12-25", "2026-12-26", "2026-12-27", "2026-12-31", "2027-01-01", "2027-01-02"]);
  const lunch = Object.freeze({ orderStart: 660, orderEnd: 820, pickupStart: 680, pickupEnd: 840 });

  function forDate(date) {
    const active = date >= start && date <= end;
    return { active, closed: active && closedDates.has(date), lunch };
  }

  return Object.freeze({ end, forDate });
})();
if (typeof module !== "undefined" && module.exports) module.exports = HOLIDAY_HOURS;
