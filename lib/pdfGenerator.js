// import puppeteer from 'puppeteer-core';
// import fs from 'fs';

// export function getChromeExecutablePath() {
//     if (process.env.CHROME_EXECUTABLE_PATH) {
//         return process.env.CHROME_EXECUTABLE_PATH;
//     }
//     switch (process.platform) {
//         case 'win32':
//             const winPaths = [
//                 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
//                 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
//                 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
//                 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
//             ];
//             for (const p of winPaths) {
//                 if (fs.existsSync(p)) return p;
//             }
//             return 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'; // fallback
//         case 'darwin':
//             return '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
//         default:
//             return '/usr/bin/google-chrome';
//     }
// }

// export async function generatePdfBuffer(htmlString) {
//     let browser;
//     try {
//         browser = await puppeteer.launch({
//             executablePath: getChromeExecutablePath(),
//             headless: 'new',
//             args: ['--no-sandbox', '--disable-setuid-sandbox']
//         });
//         const page = await browser.newPage();

//         await page.emulateMediaType('screen');
//         await page.setContent(htmlString, { waitUntil: 'networkidle0' });

//         await page.evaluateHandle('document.fonts.ready');
//         await page.evaluate(() => {
//             const A4_HEIGHT = 1122.24;


//             const main = document.querySelector('.invoice-main');
//             const footer = document.querySelector('.footer');

//             if (main && footer) {

//                 main.style.WebkitBoxDecorationBreak = 'clone';
//                 main.style.boxDecorationBreak = 'clone';

//                 document.body.style.display = 'block';
//                 main.style.minHeight = '0px';

//                 const avoidElements = Array.from(document.querySelectorAll('.items-table tr, .totals-table, .subject-block'));

//                 for (const el of avoidElements) {
//                     const rect = el.getBoundingClientRect();
//                     const elTop = rect.top + window.scrollY;
//                     const elBottom = rect.bottom + window.scrollY;

//                     const currentPage = Math.ceil(elTop / A4_HEIGHT) || 1;
//                     const pageBottom = currentPage * A4_HEIGHT;

//                     if (elBottom > pageBottom && elTop < pageBottom) {
//                         const pushAmount = (pageBottom - elTop) + 1;

//                         let filler;
//                         if (el.tagName === 'TR') {
//                             filler = document.createElement('tr');
//                             const td = document.createElement('td');
//                             td.colSpan = 10;
//                             td.style.height = pushAmount + 'px';
//                             td.style.padding = '0';
//                             td.style.border = 'none';
//                             filler.appendChild(td);
//                         } else {
//                             filler = document.createElement('div');
//                             filler.style.height = pushAmount + 'px';
//                         }

//                         el.parentNode.insertBefore(filler, el);

//                         if (el.tagName !== 'TR') {
//                             const breathingRoom = document.createElement('div');
//                             breathingRoom.style.height = '40px';
//                             breathingRoom.style.lineHeight = '40px';
//                             breathingRoom.style.color = 'transparent';
//                             breathingRoom.innerHTML = '&nbsp;';

//                             el.style.marginTop = '0px';
//                             el.parentNode.insertBefore(breathingRoom, el);
//                         }
//                     }
//                 }

//                 const mainHeight = main.getBoundingClientRect().height;
//                 const footerHeight = footer.getBoundingClientRect().height;
//                 const totalHeight = mainHeight + footerHeight;

//                 const finalPages = Math.ceil(totalHeight / A4_HEIGHT);

//                 const targetMainHeight = Math.floor(finalPages * A4_HEIGHT - footerHeight) - 1;

//                 main.style.height = targetMainHeight + 'px';
//             }
//         });

//         const finalHtml = await page.content();
//         require('fs').writeFileSync('debug_layout.html', finalHtml);

//         const pdfBuffer = await page.pdf({
//             format: 'A4',
//             printBackground: true,
//             margin: { top: '0', right: '0', bottom: '0', left: '0' }
//         });

//         return pdfBuffer;
//     } catch (error) {
//         console.error("Error generating PDF:", error);
//         throw error;
//     } finally {
//         if (browser) {
//             await browser.close();
//         }
//     }
// }

import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";
import fs from "node:fs";

export function getChromeExecutablePath() {
    if (process.platform === "win32") {
        const paths = [
            "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
            "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
            "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
            "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
        ];

        for (const path of paths) {
            if (fs.existsSync(path)) {
                return path;
            }
        }
    }

    if (process.platform === "darwin") {
        const path =
            "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

        if (fs.existsSync(path)) {
            return path;
        }
    }

    if (process.platform === "linux") {
        const paths = [
            "/usr/bin/google-chrome",
            "/usr/bin/google-chrome-stable",
            "/usr/bin/chromium",
            "/usr/bin/chromium-browser",
        ];

        for (const path of paths) {
            if (fs.existsSync(path)) {
                return path;
            }
        }
    }

    return null;
}

async function launchBrowser() {
    const isVercel =
        process.env.VERCEL === "1";

    /**
     * Vercel / serverless
     */
    if (isVercel) {
        const executablePath =
            await chromium.executablePath();

        return puppeteer.launch({
            args: [
                ...chromium.args,
                "--no-sandbox",
                "--disable-setuid-sandbox",
                "--disable-dev-shm-usage",
                "--disable-gpu",
            ],

            defaultViewport:
                chromium.defaultViewport,

            executablePath,

            headless: chromium.headless,
        });
    }

    /**
     * Local machine
     */
    const executablePath =
        process.env.CHROME_EXECUTABLE_PATH ||
        getLocalChromePath();

    if (!executablePath) {
        throw new Error(
            "Chrome/Chromium was not found on this computer. " +
            "Set CHROME_EXECUTABLE_PATH."
        );
    }

    console.log(
        "Using local Chrome:",
        executablePath
    );

    return puppeteer.launch({
        executablePath,

        headless: true,

        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox",
        ],
    });
}

export async function generatePdfBuffer(htmlString) {
    let browser = null;

    try {
        browser =
            await launchBrowser();

        const page =
            await browser.newPage();

        await page.setViewport({
            width: 794,
            height: 1123,
            deviceScaleFactor: 1,
        });

        await page.emulateMediaType(
            "screen"
        );

        await page.setContent(
            htmlString,
            {
                waitUntil:
                    "networkidle0",
            }
        );

        await page.evaluate(
            async () => {
                if (
                    document.fonts &&
                    document.fonts.ready
                ) {
                    await document.fonts.ready;
                }
            }
        );

        /**
         * Wait for images.
         */
        await page.evaluate(
            async () => {
                const images =
                    Array.from(
                        document.images
                    );

                await Promise.all(
                    images.map(
                        (img) => {
                            if (
                                img.complete
                            ) {
                                return Promise.resolve();
                            }

                            return new Promise(
                                (resolve) => {
                                    img.addEventListener(
                                        "load",
                                        resolve,
                                        {
                                            once: true,
                                        }
                                    );

                                    img.addEventListener(
                                        "error",
                                        resolve,
                                        {
                                            once: true,
                                        }
                                    );
                                }
                            );
                        }
                    )
                );
            }
        );

        /**
         * Your invoice pagination logic.
         */
        await page.evaluate(
            () => {
                const A4_HEIGHT =
                    1122.52;

                const main =
                    document.querySelector(
                        ".invoice-main"
                    );

                const footer =
                    document.querySelector(
                        ".footer"
                    );

                if (!main || !footer) {
                    return;
                }

                main.style.webkitBoxDecorationBreak =
                    "clone";

                main.style.boxDecorationBreak =
                    "clone";

                document.body.style.display =
                    "block";

                main.style.minHeight =
                    "0px";

                const avoidElements =
                    Array.from(
                        document.querySelectorAll(
                            ".items-table tr, .totals-table, .subject-block"
                        )
                    );

                for (
                    const el of avoidElements
                ) {
                    const rect =
                        el.getBoundingClientRect();

                    const elTop =
                        rect.top +
                        window.scrollY;

                    const elBottom =
                        rect.bottom +
                        window.scrollY;

                    const currentPage =
                        Math.ceil(
                            elTop /
                            A4_HEIGHT
                        ) || 1;

                    const pageBottom =
                        currentPage *
                        A4_HEIGHT;

                    if (
                        elBottom >
                        pageBottom &&
                        elTop <
                        pageBottom
                    ) {
                        const pushAmount =
                            pageBottom -
                            elTop +
                            1;

                        let filler;

                        if (
                            el.tagName ===
                            "TR"
                        ) {
                            filler =
                                document.createElement(
                                    "tr"
                                );

                            const td =
                                document.createElement(
                                    "td"
                                );

                            td.colSpan = 10;

                            td.style.height =
                                `${pushAmount}px`;

                            td.style.padding =
                                "0";

                            td.style.border =
                                "none";

                            filler.appendChild(
                                td
                            );
                        } else {
                            filler =
                                document.createElement(
                                    "div"
                                );

                            filler.style.height =
                                `${pushAmount}px`;
                        }

                        el.parentNode.insertBefore(
                            filler,
                            el
                        );

                        if (
                            el.tagName !==
                            "TR"
                        ) {
                            const breathingRoom =
                                document.createElement(
                                    "div"
                                );

                            breathingRoom.style.height =
                                "40px";

                            breathingRoom.style.lineHeight =
                                "40px";

                            breathingRoom.style.color =
                                "transparent";

                            breathingRoom.innerHTML =
                                "&nbsp;";

                            el.style.marginTop =
                                "0px";

                            el.parentNode.insertBefore(
                                breathingRoom,
                                el
                            );
                        }
                    }
                }

                const mainHeight =
                    main.getBoundingClientRect()
                        .height;

                const footerHeight =
                    footer.getBoundingClientRect()
                        .height;

                const totalHeight =
                    mainHeight +
                    footerHeight;

                const finalPages =
                    Math.max(
                        1,
                        Math.ceil(
                            totalHeight /
                            A4_HEIGHT
                        )
                    );

                const targetMainHeight =
                    Math.floor(
                        finalPages *
                        A4_HEIGHT -
                        footerHeight
                    ) - 1;

                main.style.height =
                    `${targetMainHeight}px`;
            }
        );

        await new Promise(
            (resolve) =>
                setTimeout(
                    resolve,
                    100
                )
        );

        const pdf =
            await page.pdf({
                format: "A4",

                printBackground: true,

                preferCSSPageSize:
                    false,

                displayHeaderFooter:
                    false,

                margin: {
                    top: "0mm",
                    right: "0mm",
                    bottom: "0mm",
                    left: "0mm",
                },
            });

        return Buffer.from(pdf);
    } catch (error) {
        console.error(
            "PDF generation error:",
            error
        );

        throw error;
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}
