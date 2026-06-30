import { generateInvoiceEmailHtml } from "./lib/emailTemplate.js";
import fs from "fs";

const dummyData = {
    clientName: "Client Name",
    invoiceAmount: "5000.00",
    invoiceNo: "CN0001",
    invoiceDate: "dd mm yyyy",
    dueDate: "dd mm yyyy",
    downloadLink: "#"
};

const html = generateInvoiceEmailHtml(dummyData);
fs.writeFileSync("public/test.html", html);
console.log("Written to public/test.html");
