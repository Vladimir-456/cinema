import { NoMovieText } from "../const";
import AbstractView from "../framework/view/abstract-view";

const createFailedViewTemplate = (filterType) => {
    return (`<p class="films-list__message">${NoMovieText[filterType]}</p>`)
};

export default class FailedView extends AbstractView {
    #filerType = null;
    constructor({ filterType }) {
        super();
        this.#filerType = filterType;
    }
    get template () {
        return createFailedViewTemplate(this.#filerType);
    }
};