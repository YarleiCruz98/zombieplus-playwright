const { test } = require('../support');

test('Deve fazer login como Administrador', async ({ page }) => {
    await page.loginPage.visit();
    await page.loginPage.submitForm('admin@zombieplus.com', 'pwd123');
    await page.moviesPage.isLoggedIn();
});

test('Não deve logar com senha incorreta', async ({ page }) => {
    await page.loginPage.visit();
    await page.loginPage.submitForm('admin@zombieplus.com', 'wrongpassword');
    const message = 'Oops!Ocorreu um erro ao tentar efetuar o login. Por favor, verifique suas credenciais e tente novamente.';
    await page.toast.toastContainText(message);
});

test('Não deve logar com o e-mail inválido', async ({ page }) => {
    await page.loginPage.visit();
    await page.loginPage.submitForm('invalidemail.com', 'pwd123');
    const message = 'Email incorreto';
    await page.alert.alertHaveText(message);
});

test('Não deve logar com o campo de email vazio', async ({ page }) => {
    await page.loginPage.visit();
    await page.loginPage.submitForm('', 'pwd123');
    const message = 'Campo obrigatório';
    await page.alert.alertHaveText(message);
});

test('Não deve logar com o campo de senha vazio', async ({ page }) => {
    await page.loginPage.visit();
    await page.loginPage.submitForm('admin@zombieplus.com', '');
    const message = 'Campo obrigatório';
    await page.alert.alertHaveText(message);
});

test('Não deve logar com o campo de e-mail e senha vazios', async ({ page }) => {
    await page.loginPage.visit();
    await page.loginPage.submitForm('', '');
    const message = 'Campo obrigatório';
    await page.alert.alertHaveText([message, message]);
});