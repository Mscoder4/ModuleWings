import fs from "fs";
import path from "path";

export function generateReceiptPdfHtml(data) {
    const {
        clientName = "Client Name",
        invoiceAmount = "0.00",
        invoiceNo = "CN0001",
        invoiceDate = "dd mm yyyy",
        dueDate = "dd mm yyyy",
        receivedDate = "dd-mm-yyyy"
    } = data;

    const getBase64 = (filePath, mimeType) => {
        try {
            const fullPath = path.join(process.cwd(), "public", filePath);
            const file = fs.readFileSync(fullPath);
            return `data:${mimeType};base64,${file.toString('base64')}`;
        } catch (e) {
            console.error("Error reading file for base64:", filePath);
            return "";
        }
    };

    const logoBase64 = getBase64('/assets/images/invoice_logo.svg', 'image/svg+xml');
    const signBase64 = getBase64('/assets/images/danishsig.svg', 'image/svg+xml');

    const fontSatoshiReg = getBase64('/assets/fonts/satoshi/Satoshi-Regular.otf', 'font/otf');
    const fontSatoshiMed = getBase64('/assets/fonts/satoshi/Satoshi-Medium.otf', 'font/otf');
    const fontSatoshiBold = getBase64('/assets/fonts/satoshi/Satoshi-Bold.otf', 'font/otf');
    const fontSatoshiBlk = getBase64('/assets/fonts/satoshi/Satoshi-Black.otf', 'font/otf');
    
    const fontManropeReg = getBase64('/assets/fonts/Manrope/static/Manrope-Regular.ttf', 'font/ttf');
    const fontManropeMed = getBase64('/assets/fonts/Manrope/static/Manrope-SemiBold.ttf', 'font/ttf');
    const fontManropeBold = getBase64('/assets/fonts/Manrope/static/Manrope-Bold.ttf', 'font/ttf');

    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <style>
            @font-face { font-family: 'Satoshi-regular'; src: url('${fontSatoshiReg}') format('opentype'); }
            @font-face { font-family: 'Satoshi-medium'; src: url('${fontSatoshiMed}') format('opentype'); }
            @font-face { font-family: 'Satoshi-bold'; src: url('${fontSatoshiBold}') format('opentype'); }
            @font-face { font-family: 'Satoshi-black'; src: url('${fontSatoshiBlk}') format('opentype'); }
            @font-face { font-family: 'Manrope-regular'; src: url('${fontManropeReg}') format('truetype'); }
            @font-face { font-family: 'Manrope-semibold'; src: url('${fontManropeMed}') format('truetype'); }
            @font-face { font-family: 'Manrope-bold'; src: url('${fontManropeBold}') format('truetype'); }
            
            html, body { margin: 0; padding: 0; background-color: #ffffff; }
            * { box-sizing: border-box; }
        </style>
    </head>
    <body>
        <div style="font-family: 'Satoshi', 'Satoshi-regular', 'DejaVu Sans', sans-serif; font-size: 11px; line-height: 1.5; color: #000000; background-color: #ffffff; display: block;">
            <div style="box-sizing: border-box; padding: 82px 82px 24px 82px; background: #E9EDF6;">
                <!-- Header -->
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 60px;">
                    <tbody>
                        <tr>
                            <td style="vertical-align: middle; text-align: left;">
                                <img src="${logoBase64}" alt="ModuleWings" style="height: 44px; width: auto; display: block;" />
                            </td>
                            <td style="text-align: right; vertical-align: middle; font-size: 40.03px; font-weight: 600; color: #000000; white-space: nowrap; font-family: 'Manrope-semibold', sans-serif;">
                                RECEIPT
                            </td>
                        </tr>
                    </tbody>
                </table>

                <table style="width: 100%; border-collapse: collapse; margin-bottom: 36px;">
                    <tbody>
                        <tr>
                            <td style="width: 55%; vertical-align: top;">
                                <div style="font-family: 'Satoshi-medium', sans-serif; font-size: 20.02px; color: #000000; margin-bottom: 14px;">${clientName}</div>
                                <table style="font-size: 13px; margin-top: 30px; border-collapse: collapse;">
                                    <tbody>
                                        <tr>
                                            <td style="font-weight: 400; color: #000000; white-space: nowrap; width: 70px;">Invoice Date:&nbsp;</td>
                                            <td style="font-family: 'Satoshi-bold', sans-serif; color: #000000;">${invoiceDate}</td>
                                        </tr>
                                        <tr>
                                            <td style="font-weight: 400; color: #000000; white-space: nowrap; width: 70px;">Invoice No.: &nbsp;</td>
                                            <td style="font-family: 'Satoshi-bold', sans-serif; color: #000000;">${invoiceNo}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                            <td style="width: 45%; vertical-align: top; text-align: right; font-size: 13.34px; line-height: 1.4; font-weight: 300; color: #000000;">
                                New Delhi Delhi 110094<br />
                                India<br />
                                +91 8447924973<br />
                                billing@modulewings.com<br />
                                <a style="text-decoration: none; color: #000000;" href="https://modulewings.com">www.modulewings.com</a>
                            </td>
                        </tr>
                    </tbody>
                </table>

                <!-- Middle Part specific to Receipt -->
                <div style="margin-top: 71px; background-color: #1231FF; color: #ffffff; width: 160px; height: 30px; display: flex; align-items: center; justify-content: center; font-family: 'Satoshi-medium', sans-serif; font-size: 12px;">
                    Payment Receipt
                </div>

                <table style="width: 100%; margin-top: 50px; border-collapse: collapse;">
                    <tbody>
                        <tr>
                            <td style="vertical-align: top;">
                                <table style="border-collapse: collapse;">
                                    <tbody>
                                        <tr>
                                            <td style="font-family: 'Satoshi-regular', sans-serif; font-size: 10px; color: #000000; padding-bottom: 17px; padding-right: 98px;">Payment Date</td>
                                            <td style="font-family: 'Satoshi-medium', sans-serif; font-size: 10px; color: #000000; padding-bottom: 17px;">${receivedDate}</td>
                                        </tr>
                                        <tr>
                                            <td style="font-family: 'Satoshi-regular', sans-serif; font-size: 10px; color: #000000; padding-bottom: 17px; padding-right: 98px;">Payment Mode</td>
                                            <td style="font-family: 'Satoshi-medium', sans-serif; font-size: 10px; color: #000000; padding-bottom: 17px;">Bank Transfer</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                            <td style="vertical-align: top; text-align: right;">
                                <div style="display: inline-flex; flex-direction: column; justify-content: center; align-items: center; width: 180px; height: 80px; background-color: #1231FF; border-radius: 5px; color: #ffffff;">
                                    <div style="font-family: 'Satoshi-medium', sans-serif; font-size: 10px;">Amount Received</div>
                                    <div style="font-family: 'Satoshi-black', sans-serif; font-weight: 900; font-size: 20px;">₹${invoiceAmount}</div>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>

                <table style="width: 100%; margin-top: 50px; border-collapse: collapse;">
                    <tbody>
                        <tr>
                            <td style="vertical-align: top;">
                                <div style="font-family: 'Satoshi-regular', sans-serif; font-size: 10px; color: #000000; margin-bottom: 7px;">Received From</div>
                                <div style="font-family: 'Satoshi-medium', sans-serif; font-size: 15px; color: #000000;">${clientName}</div>
                            </td>
                            <td style="vertical-align: top; text-align: right;">
                                <img src="${signBase64}" alt="Signature" style="width: 80px; display: block; margin-left: auto; margin-right: 0; filter: brightness(0);" />
                                <div style="font-size: 10px; font-family: 'Satoshi-regular', sans-serif; color: #000000; text-align: right; margin-right: 10px;">Authorised By</div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Footer Section -->
            <div style="background-color: #1231FF; color: #ffffff; padding: 0 82px 24px 82px; flex-shrink: 0; height: 350px; box-sizing: border-box; display: flex; flex-direction: column;">
                <div style="margin-top: 83px; font-family: 'Satoshi-bold', sans-serif; font-size: 15px; margin-bottom: 20px;">Payment for</div>

                <table style="width: 100%; border-collapse: collapse; background-color: rgba(255, 255, 255, 0.1); border-radius: 3px; margin-bottom: 15px; height: 30px;">
                    <thead>
                        <tr>
                            <th style="width: 25%; font-family: 'Satoshi-medium', sans-serif; font-size: 10px; text-align: left; padding-left: 15px; vertical-align: middle; font-weight: normal;">Invoice Number</th>
                            <th style="width: 25%; font-family: 'Satoshi-medium', sans-serif; font-size: 10px; text-align: center; vertical-align: middle; font-weight: normal;">Invoice Date</th>
                            <th style="width: 25%; font-family: 'Satoshi-medium', sans-serif; font-size: 10px; text-align: center; vertical-align: middle; font-weight: normal;">Invoice Amount</th>
                            <th style="width: 25%; font-family: 'Satoshi-medium', sans-serif; font-size: 10px; text-align: right; padding-right: 15px; vertical-align: middle; font-weight: normal;">Payment Amount</th>
                        </tr>
                    </thead>
                </table>

                <table style="width: 100%; border-collapse: collapse; height: 30px; margin-bottom: 21px;">
                    <tbody>
                        <tr>
                            <td style="width: 25%; font-family: 'Satoshi-bold', sans-serif; font-size: 10px; text-align: left; padding-left: 15px; vertical-align: middle;">${invoiceNo}</td>
                            <td style="width: 25%; font-family: 'Satoshi-bold', sans-serif; font-size: 10px; text-align: center; vertical-align: middle;">${invoiceDate}</td>
                            <td style="width: 25%; font-family: 'Satoshi-bold', sans-serif; font-size: 10px; text-align: center; vertical-align: middle;">₹${invoiceAmount}</td>
                            <td style="width: 25%; font-family: 'Satoshi-bold', sans-serif; font-size: 10px; text-align: right; padding-right: 15px; vertical-align: middle;">₹${invoiceAmount}</td>
                        </tr>
                    </tbody>
                </table>

                <hr style="border: none; border-top: 1px solid rgba(255, 255, 255, 0.25); width: 100%; margin: 0 0 20px 0;" />
                <table style="width: 100%; margin-top: 0; border-collapse: collapse;">
                    <tbody>
                        <tr>
                            <td style="padding-left: 30px; vertical-align: middle;">
                                <div style="font-size: 26px; font-weight: 700; color: #ffffff;">Thank You!</div>
                                <div style="font-size: 12px; color: #ffffff; margin-top: -5px;">for trusting our services. Looking forward to working again.</div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </body>
    </html>
    `;
}
