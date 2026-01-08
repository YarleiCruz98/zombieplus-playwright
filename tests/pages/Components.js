const { expect } = require('@playwright/test');
export class Toast {
    constructor(page) {
        this.page = page;
    }

    async toastContainText(message) {
        // Filter by the expected message to avoid strict mode violation with multiple toasts
        const toast = this.page.locator('.toast').filter({ hasText: message }).first();
        await expect(toast).toBeVisible();
        await expect(toast).toContainText(message);
        await expect(toast).not.toBeVisible({ timeout: 5000 });
    }
}
export class Alert {
    constructor(page) {
        this.page = page;
    }
    
    async alertHaveText(message) {
        const alert = this.page.locator('[class$="alert"]');
        await expect(alert).toHaveText(message);
    }
}