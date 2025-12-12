// main.ts
import { generate } from "npm:@pdfme/generator";

Deno.serve(async (req: Request) => {
  try {
    if (req.method !== "POST") {
      return new Response("Método no permitido", { status: 405 });
    }

    const body = await req.json();
    const { template, inputs } = body;

    if (!template || !inputs) {
      return new Response("Faltan template o inputs", { status: 400 });
    }

    const pdf = await generate({ template, inputs });

    return new Response(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=output.pdf",
      },
    });

  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: String(error) }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
});
