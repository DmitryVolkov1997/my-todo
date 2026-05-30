export const getCurrentDate = (date) => {
    const currentDate = date ? new Date(date) : new Date();

    if (Number.isNaN(currentDate.getTime())) return '';

    return currentDate.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
}
