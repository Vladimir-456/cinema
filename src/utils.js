import dayjs from 'dayjs';

const DATE_FORMAT = 'YYYY' 


const humanizeDate = (date, format = DATE_FORMAT) => {
    return date ? dayjs(date).format(format) : '';
}

function sortByDate(a, b) {
    return dayjs(b.film_info.release.date).diff(dayjs(a.film_info.release.date), 'years');
}

function sortByRating(a, b) {
    return b.film_info.total_rating - a.film_info.total_rating;
}

function sortByDefault(a, b) {
    return 0;
}

const humanizeMovieDuration = (minutes) => minutes ? `${Math.floor(minutes / 60)}h ${minutes % 60}min` : '';



export { humanizeDate, humanizeMovieDuration, sortByDate, sortByRating, sortByDefault };