const MONTHS_ES = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
];

export function formatDateToMonthYear(dateString: string): string {
    if (!dateString) return "";
    const date = new Date(dateString);
    const month = MONTHS_ES[date.getMonth()];
    const year = date.getFullYear();
    return `${month} ${year}`;
}
