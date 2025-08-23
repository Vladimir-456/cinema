
export default class FiltersModel {
    #filterType = null;
    get filterType() {
        return this.#filterType;
    }
    set filterType(value) {
        this.#filterType = value;
    }
}