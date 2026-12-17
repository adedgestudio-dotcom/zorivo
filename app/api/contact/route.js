export async function GET() {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:Sarrah Bharmal",
    "N:Bharmal;Sarrah;;;",
    "ORG:Zorivo",
    "TITLE:Founder & Developer",
    "TEL;TYPE=CELL:+916382469764",
    "EMAIL:zorivoworks@gmail.com",
    "URL:https://zorivo.in",
    "URL:https://pakki-baat.in",
    "NOTE:Our Products: pakki-baat.in",
    "END:VCARD",
  ].join("\r\n");

  return new Response(vcard, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'inline; filename="Sarrah_Bharmal.vcf"',
      "Cache-Control": "no-store",
    },
  });
}
