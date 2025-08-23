import AbstractView from "../framework/view/abstract-view";

const createFilmListTemplate = () => {
    return (
         `<section class="films">
            <h2 class="films-list__title visually-hidden">All movies. Upcoming</h2>
            <section class="films-list">
                <div class="films-list__container">
                </div>
            </section>
        </section>`
    )
}

export default class Films extends AbstractView{
    get template() {
        return createFilmListTemplate();
    }
}