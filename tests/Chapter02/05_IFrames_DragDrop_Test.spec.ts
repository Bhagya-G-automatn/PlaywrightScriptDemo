import { test, expect } from '@playwright/test'

test('IFrames Drag and drop elements in playwright', async ({ page }) => {
    await page.goto('https://jqueryui.com/droppable/');

    //iFrame element
    const iframe = page.frameLocator('[class="demo-frame"]');
    //drag,drop element
    const dragElement = iframe.locator('[id="draggable"]'); //css selector
    const dropElement = iframe.locator('[id="droppable"]');

    await dragElement.dragTo(dropElement);
})
