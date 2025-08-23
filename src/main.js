import { render, RenderPosition } from './framework/render.js';
import FiltersView from './view/filters.js';
import ProfileView from './view/profile-view.js';
import MovieApiService from './api-service.js';
import BoardPresenter from './presenter/board-presenter.js';
import FilmModel from './model/film-model.js';
import {AUTHORIZATION, END_POINT} from './const.js';

const mainContainer = document.querySelector('.main')
const headerContainer = document.querySelector('.header');
const movieApiService = new MovieApiService(END_POINT, AUTHORIZATION);


render(new ProfileView(), headerContainer, RenderPosition.BEFOREEND);
render(new FiltersView(), mainContainer);

const filmModel = new FilmModel({
    movieApiService : movieApiService
});

const boardPresenter = new BoardPresenter({
    boardComponent: mainContainer, 
    filmModel: filmModel
});

boardPresenter.init();
