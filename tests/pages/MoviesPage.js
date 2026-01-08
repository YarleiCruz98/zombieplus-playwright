const { expect } = require('@playwright/test');
export class MoviesPage { 
    constructor(page) {
        this.page = page;
    }
    async isLoggedIn() {
        await this.page.waitForLoadState('networkidle');
        const logoutLink = this.page.locator('a[href="/logout"]', { hasText: /sair/i });
        await expect(logoutLink).toBeVisible();
        await expect(this.page).toHaveURL(/.*admin/);
    }
    async createMovie(title, overview, company, release_year) {
        await this.page.locator('a[href="/admin/movies/register"]').click();
        await expect(this.page.getByRole('heading', { name: 'Cadastrar novo Filme' })).toBeVisible();
        await this.page.locator('input[name="title"]').fill(title);
        await this.page.locator('textarea[name="overview"]').fill(overview);
        await this.page.locator('#select_company_id .react-select__indicator').click();
        await this.page.locator('.react-select__option').filter({ hasText: company }).click();
        await this.page.locator('#select_year .react-select__indicator').click();
        await this.page.locator('.react-select__option').filter({ hasText: release_year }).click();
        await this.page.getByRole('button').and(this.page.getByText('Cadastrar')).click();
        await this.page.waitForLoadState('networkidle');
    }
    async verifyMovieInList(title) {
        const movie = this.page.locator('.title').and(this.page.getByRole('cell', { name: title }));
        await expect(movie).toBeVisible();
    }
}