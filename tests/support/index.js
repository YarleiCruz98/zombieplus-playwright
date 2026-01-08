const { test: base, expect} = require('@playwright/test');

const { LandingPage } = require('../pages/LandingPage');
const { MoviesPage } = require('../pages/MoviesPage');
const { LoginPage } = require('../pages/LoginPage');
const { Toast } = require('../pages/Components');
const { Alert } = require('../pages/Components');


const test = base.extend({
    page : async ({ page }, use) => {
        await use({
            ...page,
            landingPage: new LandingPage(page),
            moviesPage: new MoviesPage(page),
            loginPage: new LoginPage(page),
            toast: new Toast(page),
            alert: new Alert(page)
        });
    }
});

export { test, expect };