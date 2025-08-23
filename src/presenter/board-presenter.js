import { remove, render } from '../framework/render.js';
import { SortType } from '../const.js';
import { sortByDate, sortByRating } from '../utils.js';
import SortView from '../view/sort-view.js';
import Films from '../view/films.js';
import FilmsList from '../view/films-list.js';
import ShowMoreView from '../view/show-more.js';
import FailedView from '../view/failed-view.js';
import MoviePresenter from './movie-presenter.js';

export default class BoardPresenter {
    filmsView = new Films();
    filmListView = new FilmsList();
    #showMoreButtonView = new ShowMoreView();
    #filmsContainer = null;
    #boardComponent = null;
    #filmModel = null;
    #moviePresenters = new Map();
    #failedComponent = null;
    #sortView = null;
    #filterType = null;
    #currentSortType = SortType.DEFAULT;

    constructor({ boardComponent, filmModel }) {
        this.#boardComponent = boardComponent;
        this.#filmModel = filmModel;
    }

    async init () {
        await this.#filmModel.init();
        this.boardMovies = [...this.#filmModel.movies];
        this.#renderSort();
        render(this.filmsView, this.#boardComponent);

        this.#filmsContainer = this.filmsView.element.querySelector('.films-list__container');
        this.#renderPoints();
        this.#renderShowMoreButton();
    }

    get movies() {
        const movies = [...this.#filmModel.movies];
        switch (this.#currentSortType) {
            case SortType.DEFAULT:
                return movies;
            case SortType.DATE:
                movies.sort(sortByDate);
                break;
            case SortType.RATING:
                movies.sort(sortByRating);
                break;
        }

        return movies;
    }

    #renderShowMoreButton() {
        render(this.#showMoreButtonView, this.#filmsContainer);
    }

    #renderSort() {
        this.#sortView = new SortView({
            onSortTypeChange: this.#handleSortTypeChange,
            currentSortType: this.#currentSortType
        }); 
        render(this.#sortView, this.#boardComponent);
    }

    #renderEvent(event) {
        const moviePresenter = new MoviePresenter({
        movieListContainer: this.filmsView.element.querySelector('.films-list__container'),
        moviesModel: this.#filmModel
    });

    moviePresenter.init(event);
     this.#moviePresenters.set(event.id, moviePresenter);
    }

    #renderPoints() {
        this.movies.forEach(movie => {
            this.#renderEvent(movie);
        });
    }

    #clearPointList() {
        remove(this.#showMoreButtonView);
        this.#moviePresenters.forEach((presenter) => presenter.destroy());
        this.#moviePresenters.clear();
  }

    #handleSortTypeChange = (sortType) => {
        console.log(sortType);
        if (this.#currentSortType === sortType) {
            return;
        }
        this.#currentSortType = sortType;
        this.#clearPointList();
        this.#renderPoints();
    };

    #renderBoard() {
        render(this.filmsView, this.#boardComponent);

        const movies = this.movies;

        if (movies.length === 0) {
            this.#renderDataError();
        }
    }

    #renderDataError() {
        this.#failedComponent = new FailedView({
            filterType: this.#filterType
        });
        render(this.#failedComponent, this.#boardComponent);
  }

    // #renderSort() {
    //     this.#sortView = new SortView({
    //         onSortTypeChange: this.#handleSortTypeChange,
    //         currentSortType: this.#currentSortType
    //     });
    // }

    //  #handleSortTypeChange = (sortType) => {
    //     if (this.#currentSortType === sortType) {
    //     return;
    //     }
    //     this.#currentSortType = sortType;
    //     this.#clearPointList();
    //     this.#renderPoints();
    // };

    // #renderFilm() {
    //     const filmPresenter = new FilmPresenter({
    //         filmContainer: this.#cinemaMainContainer,
    //         filmModel: this.#filmModel
    //     })
    // }
}