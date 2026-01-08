const { test, expect } = require('../support');
const {faker} = require('@faker-js/faker');

let randomName
let randomEmail

test.beforeAll(async() => {
  randomName = faker.person.fullName();
  randomEmail = faker.internet.email();
});

test('Deve cadastrar um lead na fila de espera', async ({ page }) => {
  console.log({ randomName, randomEmail });
  await page.landingPage.visit();
  await page.landingPage.openModal();
  await page.landingPage.fillForm(randomName, randomEmail);
  await page.landingPage.submitForm();
  const message = 'Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato!'
  await page.toast.toastContainText(message);
});

test('Não deve cadastrar um lead na fila de espera', async ({ page, request }) => {
  const randomName = faker.person.fullName();
  const randomEmail = faker.internet.email();
  const newLead = await request.post('http://localhost:3333/leads', {
    data: {
      name: randomName,
      email: randomEmail
    }
  });
  expect(newLead.ok()).toBeTruthy();

  await page.landingPage.visit();
  await page.landingPage.openModal();
  await page.landingPage.fillForm(randomName, randomEmail);
  await page.landingPage.submitForm();
  const message = 'O endereço de e-mail fornecido já está registrado em nossa fila de espera.'
  await page.toast.toastContainText(message);
});

test('Não deve cadastrar com e-mail inválido', async ({ page }) => {
  await page.landingPage.visit();
  await page.landingPage.openModal();
  await page.landingPage.fillForm(randomName, 'invalidemail.com');
  await page.landingPage.submitForm();
  await page.alert.alertHaveText('Email incorreto');

});

test('Não deve cadastrar com campo nome vazio', async ({ page }) => {
  await page.landingPage.visit();
  await page.landingPage.openModal();
  await page.landingPage.fillForm('', randomEmail);
  await page.landingPage.submitForm();
  await page.alert.alertHaveText('Campo obrigatório');
});

test('Não deve cadastrar com campo e-mail vazio', async ({ page }) => {
  await page.landingPage.visit();
  await page.landingPage.openModal();
  await page.landingPage.fillForm(randomName, '');
  await page.landingPage.submitForm();
  await page.alert.alertHaveText('Campo obrigatório');
});

test('Não deve cadastrar com campo e-mail e nome vazios', async ({ page }) => {
  await page.landingPage.visit();
  await page.landingPage.openModal();
  await page.landingPage.fillForm('', '');
  await page.landingPage.submitForm();
  await page.alert.alertHaveText(['Campo obrigatório', 'Campo obrigatório']);
});