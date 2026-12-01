export const formatJoinedDate = (rawDate) => {
    const dateObj = new Date(rawDate.replace(" ", "T"));
    return new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric"
    }).format(dateObj);
};