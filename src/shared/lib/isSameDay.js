export const isSameDay = (date1, date2) => {
    const d1 = date1 ? new Date(date1) : new Date();
    const d2 = date2 ? new Date(date2) : new Date();

    if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime())) return false;

    return (
        d1.getFullYear() === d2.getFullYear() &&
        d1.getMonth() === d2.getMonth() &&
        d1.getDate() === d2.getDate()
    );
};