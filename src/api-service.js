import ApiService from './framework/api-service';
const Method = {
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
    DELETE: 'DELETE'
}

export default class MovieApiService extends ApiService {

    get movies() {
        return this._load({url: 'movies'}).then(ApiService.parseResponse);
    }

    getComments (movieId) {
        return this._load({url: `comments/${movieId}`});
    }

}