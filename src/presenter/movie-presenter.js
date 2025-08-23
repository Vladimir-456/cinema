import MovieView from "../view/movie-view";
import { render, remove } from '../framework/render.js';


export default class MoviePresenter {
    #movieListContainer = null;
    #movieModel = null;
    #movieComponent = null;
    #movie = null;
    constructor({movieListContainer, movieModel}) {
        this.#movieListContainer = movieListContainer;
        this.#movieModel = movieModel;
    }

    init(movie) {
        this.#movie = movie;

        const prevMovieComponent = this.#movieComponent;

        this.#movieComponent = new MovieView({
            movie: this.#movie
        });

        if (prevMovieComponent === null) {
            render(this.#movieComponent, this.#movieListContainer);
            return;
        }
    }

    destroy () {
        remove(this.#movieComponent);
    }
}