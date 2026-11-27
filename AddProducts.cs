using Microsoft.Playwright;
using NUnit.Framework;

namespace PlaywrightNUnit;

public class Tests
{
    [Test]
    public async Task OpenGoogle()
    {
        using var playwright = await Playwright.CreateAsync();

        await using var browser =
            await playwright.Chromium.LaunchAsync(
                new BrowserTypeLaunchOptions
                {
                    Headless = false
                });

        var page = await browser.NewPageAsync();

        await page.GotoAsync("https://www.google.com");

        string title = await page.TitleAsync();

        Console.WriteLine(title);

        Assert.That(title, Does.Contain("Google"));

        await browser.CloseAsync();
    }
}