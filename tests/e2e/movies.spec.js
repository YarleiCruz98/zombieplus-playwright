const { test } = require('../support');
const { executeQuery } = require('../support/database');
const data = require('../support/fixtures/movies.json');

test('Deve poder cadastrar um novo filme', async ({ page }, testInfo) => {
    const base = data.valid_data.zmb_valid_002;
    const movie = {
        ...base,
        title: `${base.title} - dup - ${testInfo.project.name} - ${testInfo.workerIndex} - ${Date.now()}`
    };
    await executeQuery('DELETE FROM movies WHERE lower(title) = lower($1)', [movie.title]);
    await page.loginPage.visit();
    await page.loginPage.submitForm('admin@zombieplus.com', 'pwd123');
    await page.moviesPage.isLoggedIn();
    await page.moviesPage.createMovie(movie.title, movie.overview, movie.company, movie.release_year);
    await page.toast.toastContainText('UhullCadastro realizado com sucesso!');
    await page.moviesPage.verifyMovieInList(movie.title);
});

test('Não deve poder cadastrar um filme repetido', async ({ page }, testInfo) => {
    const base = data.valid_data.zmb_valid_002;
    const movie = {
        ...base,
        title: `${base.title} - dup - ${testInfo.project.name} - ${testInfo.workerIndex} - ${Date.now()}`
    };
    await page.loginPage.visit();
    await page.loginPage.submitForm('admin@zombieplus.com', 'pwd123');
    await page.moviesPage.isLoggedIn();
    await executeQuery('DELETE FROM movies WHERE lower(title) = lower($1)', [movie.title]);
    await page.moviesPage.createMovie(movie.title, movie.overview, movie.company, movie.release_year);
    await page.moviesPage.createMovie(movie.title, movie.overview, movie.company, movie.release_year);
    await page.toast.toastContainText('Oops!Este conteúdo já encontra-se cadastrado no catálogo');
});