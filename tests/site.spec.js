const { test, expect } = require('@playwright/test');

const PAGES = ['/index.html', '/about-me.html', '/projects.html'];
const SECTIONS = ['stack', 'experience', 'portfolio', 'whats-next'];

const bodyOverflow = (page) => page.evaluate(() => document.body.style.overflow);
const scrollY = (page) => page.evaluate(() => window.scrollY);
const sectionTop = (page, id) =>
    // Math.abs evita que un -0 falle contra 0
    page.evaluate((id) => Math.abs(Math.round(document.getElementById(id).getBoundingClientRect().top)), id);

// El scroll queda bloqueado mientras dura la animación de las letras
async function waitForIntro(page) {
    await expect.poll(() => bodyOverflow(page), { timeout: 20000 }).toBe('auto');
}

test.describe('Intro y scroll', () => {
    test('bloquea el scroll durante la animación y lo libera al terminar', async ({ page }) => {
        await page.goto('/index.html');
        expect(await bodyOverflow(page)).toBe('hidden');
        await waitForIntro(page);
    });

    test('al recargar a mitad de página vuelve al tope', async ({ page }) => {
        await page.goto('/index.html');
        await waitForIntro(page);
        await page.evaluate(() => window.scrollTo({ top: 3000, behavior: 'instant' }));
        expect(await scrollY(page)).toBe(3000);

        await page.reload();
        await waitForIntro(page);
        expect(await scrollY(page)).toBe(0);
    });
});

test.describe('Navegación', () => {
    for (const id of SECTIONS) {
        test(`el menú de index lleva a #${id}`, async ({ page }) => {
            await page.goto('/index.html');
            await waitForIntro(page);
            await page.locator(`#navbar .right-items a[href="#${id}"]`).click();
            await expect.poll(() => sectionTop(page, id)).toBe(0);
        });

        test(`el menú de about-me lleva a #${id}`, async ({ page }) => {
            await page.goto('/about-me.html');
            await page.locator(`#navbar a[href="./index.html#${id}"]`).click();
            await expect.poll(() => sectionTop(page, id)).toBe(0);
        });
    }
});

test.describe('Recursos y enlaces', () => {
    for (const path of PAGES) {
        test(`${path} no tiene errores de consola ni imágenes rotas`, async ({ page }) => {
            const errors = [];
            page.on('pageerror', (error) => errors.push(error.message));
            page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()));

            await page.goto(path);
            const broken = await page.evaluate(() =>
                [...document.images].filter((img) => img.complete && !img.naturalWidth).map((img) => img.src));

            expect(broken).toEqual([]);
            expect(errors).toEqual([]);
        });

        test(`${path} no desborda horizontalmente en móvil`, async ({ page }) => {
            await page.setViewportSize({ width: 375, height: 800 });
            await page.goto(path);
            const width = await page.evaluate(() => document.documentElement.scrollWidth);
            expect(width).toBeLessThanOrEqual(375);
        });
    }
});

test.describe('Contenido y enlaces', () => {
    test('el menú móvil se cierra al elegir una sección', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 800 });
        await page.goto('/index.html');
        await waitForIntro(page);
        await page.locator('.navbar-toggler').click();
        await expect(page.locator('#navbarNav')).toHaveClass(/show/);
        await page.locator('#navbarNav a[href="#portfolio"]').click();
        await expect(page.locator('#navbarNav')).not.toHaveClass(/show/);
    });

    for (const path of PAGES) {
        test(`${path}: todos los links llevan a un destino que existe`, async ({ page, request }) => {
            await page.goto(path);
            const links = await page.evaluate(() =>
                [...document.querySelectorAll('a')].map((a) => ({ raw: a.getAttribute('href'), url: a.href })));
            const origin = new URL(page.url()).origin;

            for (const { raw, url } of links) {
                expect(raw, 'link sin destino').toBeTruthy();
                expect(raw).not.toBe('#');
                // Los links externos y mailto no se visitan, para no depender de la red
                if (!url.startsWith(origin)) continue;

                const { pathname, hash } = new URL(url);
                const response = await request.get(pathname);
                expect(response.ok(), url).toBeTruthy();
                if (hash) {
                    expect(await response.text(), url).toContain(`id="${hash.slice(1)}"`);
                }
            }
        });

        test(`${path}: imágenes con alt y meta descripción`, async ({ page }) => {
            await page.goto(path);
            await expect(page.locator('img:not([alt])')).toHaveCount(0);
            await expect(page.locator('meta[name="description"]')).toHaveCount(1);
        });
    }
});
