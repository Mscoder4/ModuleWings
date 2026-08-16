import puppeteer from 'puppeteer-core';
import fs from 'fs';

export function getChromeExecutablePath() {
    if (process.env.CHROME_EXECUTABLE_PATH) {
        return process.env.CHROME_EXECUTABLE_PATH;
    }
    switch (process.platform) {
        case 'win32':
            const winPaths = [
                'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
                'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
                'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
                'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
            ];
            for (const p of winPaths) {
                if (fs.existsSync(p)) return p;
            }
            return 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'; // fallback
        case 'darwin':
            return '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
        default:
            return '/usr/bin/google-chrome';
    }
}

export async function generatePdfBuffer(htmlString) {
    let browser;
    try {
        browser = await puppeteer.launch({
            executablePath: getChromeExecutablePath(),
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        const page = await browser.newPage();
        
        // Emulate screen to avoid print media CSS overriding colors
        await page.emulateMediaType('screen');
        await page.setContent(htmlString, { waitUntil: 'networkidle0' });
        
        // Ensure custom web fonts are fully loaded before generating PDF
        await page.evaluateHandle('document.fonts.ready');
        // Dynamically calculate and simulate print page breaks to push the footer perfectly to the bottom
        await page.evaluate(() => {
            const A4_HEIGHT = 1122.24; // Exact A4 height in pixels at 96 DPI

            
            const main = document.querySelector('.invoice-main');
            const footer = document.querySelector('.footer');
            
            if (main && footer) {
                // Ensure background paints across page breaks
                main.style.WebkitBoxDecorationBreak = 'clone';
                main.style.boxDecorationBreak = 'clone';
                
                document.body.style.display = 'block';
                main.style.minHeight = '0px';
                
                // Find all elements that must not break across pages
                const avoidElements = Array.from(document.querySelectorAll('.items-table tr, .totals-table, .subject-block'));
                
                for (const el of avoidElements) {
                    const rect = el.getBoundingClientRect();
                    const elTop = rect.top + window.scrollY;
                    const elBottom = rect.bottom + window.scrollY;
                    
                    const currentPage = Math.ceil(elTop / A4_HEIGHT) || 1;
                    const pageBottom = currentPage * A4_HEIGHT;
                    
                    // If element crosses the page boundary, physically push it to the next page
                    if (elBottom > pageBottom && elTop < pageBottom) {
                        // Add 1px to guarantee it fully crosses the boundary in Chrome's print engine
                        const pushAmount = (pageBottom - elTop) + 1;
                        
                        // Filler pushes exactly past the bottom of the current page
                        let filler;
                        if (el.tagName === 'TR') {
                            filler = document.createElement('tr');
                            const td = document.createElement('td');
                            td.colSpan = 10;
                            td.style.height = pushAmount + 'px';
                            td.style.padding = '0';
                            td.style.border = 'none';
                            filler.appendChild(td);
                        } else {
                            filler = document.createElement('div');
                            filler.style.height = pushAmount + 'px';
                        }
                        
                        el.parentNode.insertBefore(filler, el);
                        
                        if (el.tagName !== 'TR') {
                            // Non-empty breathing room div prevents Chrome from collapsing space at the top of the new page
                            const breathingRoom = document.createElement('div');
                            breathingRoom.style.height = '40px';
                            breathingRoom.style.lineHeight = '40px';
                            breathingRoom.style.color = 'transparent';
                            breathingRoom.innerHTML = '&nbsp;';
                            
                            el.style.marginTop = '0px';
                            el.parentNode.insertBefore(breathingRoom, el);
                        }
                    }
                }
                
                // Now that screen layout perfectly matches print layout, measure total height
                const mainHeight = main.getBoundingClientRect().height;
                const footerHeight = footer.getBoundingClientRect().height;
                const totalHeight = mainHeight + footerHeight;
                
                const finalPages = Math.ceil(totalHeight / A4_HEIGHT);
                // Calculate exact height needed for main so that footer lands exactly at the bottom of the last page
                // We subtract 1 pixel to guarantee it doesn't spill over the Chrome A4 boundary
                const targetMainHeight = Math.floor(finalPages * A4_HEIGHT - footerHeight) - 1;
                
                main.style.height = targetMainHeight + 'px';
            }
        });
        
        const finalHtml = await page.content();
        require('fs').writeFileSync('debug_layout.html', finalHtml);
        
        const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true,
            margin: { top: '0', right: '0', bottom: '0', left: '0' }
        });
        
        return pdfBuffer;
    } catch (error) {
        console.error("Error generating PDF:", error);
        throw error;
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}
