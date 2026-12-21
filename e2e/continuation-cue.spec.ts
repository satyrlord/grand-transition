import { lockInSetup } from './helpers/setup.ts';
import { expect, test } from './helpers/fixtures.ts';
import { useFixedBrowserMatchSeed } from './helpers/match-flow.ts';

test('the draft shows one unambiguous continuation cue', async ({ page }) => {
  // Milestone 008 deals two forced connectors and no continuation on 25 percent
  // of boards, so use a fixed seed whose opening board includes `[...]`.
  await useFixedBrowserMatchSeed(page, 20_260_823);
  await page.goto('/grand-transition/');
  await page.getByRole('button', { name: 'Multiplayer' }).click();
  await lockInSetup(page);
  await page.getByRole('button', { name: 'Start match' }).click();

  const continuation = page.locator('[data-role="continuation"] .phrase-card');
  await expect(continuation).toHaveCount(1);
  await expect(continuation).toBeVisible();
  await expect(continuation).toHaveText('[...]');
});
