import { createElement } from '../render.js';
// import AbstractView from '../framework/view/abstract-view.js';
import { SortType } from '../const.js';
import AbstractView from '../framework/view/abstract-view.js';
const sortViewTemplate = (currentSortType) => (
    `<ul class="sort">
        <li><a href="#" data-sort-type="${SortType.DEFAULT}" class="sort__button ${currentSortType === SortType.DEFAULT ? 'sort__button--active' : ''}">${SortType.DEFAULT}</a></li>
        <li><a href="#" data-sort-type="${SortType.DATE}" class="sort__button ${currentSortType === SortType.DATE ? 'sort__button--active' : ''}">${SortType.DATE}</a></li>
        <li><a href="#" data-sort-type="${SortType.RATING}" daclass="sort__button ${currentSortType === SortType.RATING ? 'sort__button--active' : ''}">${SortType.RATING}</a></li>
    </ul>`
);

export default class SortView extends AbstractView {
    #currentSortType = null;
    #handleSortTypeChange = null;
    constructor({ onSortTypeChange,currentSortType }) {
        super();
        this.#currentSortType = currentSortType;
        this.#handleSortTypeChange = onSortTypeChange;

        this.element.addEventListener('click', this.#handleSortChange);
    }
 
    get template() {
        return sortViewTemplate(this.#currentSortType)
    }
    
    #handleSortChange = (evt) => {
        console.log(evt.target.dataset.sortType);
        this.#handleSortTypeChange(evt.target.dataset.sortType);
    }
}