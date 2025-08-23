import AbstractView from "../framework/view/abstract-view";

const createFilmListTemplate = () => {
    return (
        `<section class="films-list">
            <div class="films-list__container">
            </div>
        </section>
        `)
}

export default class FilmsList extends AbstractView {
    get template() {
        return createFilmListTemplate();
    }
}