import { expect } from '@playwright/test';

export class LandingPage { 
    constructor(page) {
        this.page = page;
    }
    async visit() {
        await this.page.goto('http://localhost:3000/');
    }
    async openModal() {
        await this.page.getByRole('button', { name: 'Aperte o play... se tiver coragem' }).click();
    }
    async fillForm(name, email) {
        await expect(this.page.getByTestId('modal-container').getByRole('heading')).toHaveText('Fila de espera');
        await this.page.locator('#name').fill(name);
        await this.page.getByPlaceholder('Informe seu email').fill(email);
    }
    async submitForm() {
        await expect(this.page.getByRole('button', { name: 'Quero entrar na fila!' })).toBeVisible();
        await this.page.getByText('Quero entrar na fila!').click();
    }
}