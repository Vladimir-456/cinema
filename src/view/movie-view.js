import AbstractView from '../framework/view/abstract-view.js';
import { humanizeDate, humanizeMovieDuration } from '../utils.js';

const createFilmTemplate = (movie) => {
    return (
    `<article class="film-card">
        <a class="film-card__link">
            <h3 class="film-card__title">${movie.film_info.title}</h3>
            <p class="film-card__rating">${movie.film_info.total_rating}</p>
            <p class="film-card__info">
              <span class="film-card__year">${humanizeDate(movie.film_info.release.date)}</span>
              <span class="film-card__duration">${humanizeMovieDuration(movie.film_info.duration)}</span>
              <span class="film-card__genre">${movie.film_info.genre}</span>
            </p>
            <img src="${movie.film_info.poster}" alt="" class="film-card__poster">
            <p class="film-card__description">${movie.film_info.description}</p>
            <span class="film-card__comments">${movie.comments.length} comments</span>
        </a>
        <div class="film-card__controls">
            <button class="film-card__controls-item film-card__controls-item--add-to-watchlist film-card__controls-item--active" type="button">Add to watchlist</button>
            <button class="film-card__controls-item film-card__controls-item--mark-as-watched" type="button">Mark as watched</button>
            <button class="film-card__controls-item film-card__controls-item--favorite" type="button">Mark as favorite</button>
        </div>
    </article>`
    )
}

export default class MovieView extends AbstractView{
    #movie = null;
    constructor({ movie }) {
        super();
        this.#movie = movie;
    }

    get template() {
        return createFilmTemplate(this.#movie);
    }

}