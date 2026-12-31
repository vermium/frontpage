// Column names are the Fortnox kundmall, so the file maps onto kundregistret.
// https://support.fortnox.se/produkthjalp/fakturering-plus/mallar-och-exempelfiler-till-importfunktionen
const headers = "Kundnummer,Namn,Kundtyp,Org-/Personnummer,Fakturaadress,Fakturaadress 2,Postnr,Ort,Land,Telefon,Telefon 2,Fax,E-post,Webbadress,Leveransadress - Namn,Leveransadress,Leveransadress 2,Leveransadress - Postnr,Leveransadress - Ort,Leveransadress - Land,Leveransadress - Telefon,Leveransadress - Telefon 2,Leveransadress - Fax,Besöksadress,Besöksadress - Postnr,Besöksadress - Stad,Besöksadress - Land,Branschkod (SNI),Arbetsställenr (CFAR),Butiks-id,Anteckningar,Betalningsvillkor,Leveransvillkor,Leveranssätt,Räntefakturering,Prislista,Fakturarabatt (%),Fakturaavgift,Priser inkl. moms,Valuta,Fraktavgift,Fakturatext,Vår referens,Er referens,VAT-nummer,Momstyp,Kostnadsställe (Ks),Projekt (Pr),Försäljningskonto,Offert e-post,Offert e-post - Kopia,Offert e-post - Hemlig kopia,Offert leveranssätt,Order e-post,Order e-post - Kopia,Order e-post - Hemlig kopia,Order leveranssätt,Faktura e-post,Faktura e-post - Kopia,Faktura e-post - Hemlig kopia,Faktura leveranssätt,Offert - Mall,Offert - Språk,Order - Mall,Order - Språk,Faktura - Mall,Faktura - Språk,Kontantfaktura - Mall,Kontantfaktura - Språk"

const headerNames = headers.split(",");

export type FortnoxCustomer = {
  name: string;
  address: string;
  postalCode: string;
  city: string;
  country: string;
  phone: string;
  email: string;
};

function cell(value: string) {
  const cleaned = value.replace(/[<>]/g, "").replace(/[\r\n]+/g, " ").trim();
  const safe = /^[=@]/.test(cleaned) ? `'${cleaned}` : cleaned;

  if (/[",]/.test(safe)) return `"${safe.replaceAll("\"", "\"\"")}"`;

  return safe;
}

export function fortnoxCustomerCsv(customer: FortnoxCustomer) {
  const values: Record<string, string> = {
    Namn: customer.name,
    Fakturaadress: customer.address,
    Postnr: customer.postalCode,
    Ort: customer.city,
    Land: customer.country,
    Telefon: customer.phone,
    "E-post": customer.email,
    "Faktura e-post": customer.email,
  };
  const row = headerNames.map(name => cell(values[name] ?? ""));

  return `${headers}\r\n${row.join(",")}\r\n`;
}
