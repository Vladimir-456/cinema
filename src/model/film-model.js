
export default class FilmModel {
    #movieApiService = null;
    #movies = [];
    #comments = [];

    constructor({movieApiService}) {
        this.#movieApiService = movieApiService;
    }

    async init () {
        try {
            this.#movies = await this.#movieApiService.movies;
        } catch (err) {
             this.#movies = [];
        }
    }

    get movies () {
        return this.#movies;
    }

    getMovieById(id) { 
        return this.#movies.find((movie) => movie.id === id);
    }
}