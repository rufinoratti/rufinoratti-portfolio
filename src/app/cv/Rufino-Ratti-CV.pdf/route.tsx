import { renderToBuffer } from "@react-pdf/renderer";
import { CvDocument } from "@/lib/cv-document";

export const dynamic = "force-static";

export async function GET() {
  const pdf = await renderToBuffer(<CvDocument />);

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Rufino-Ratti-CV.pdf"',
      "X-Robots-Tag": "noindex",
    },
  });
}
