import { baseStyles } from "./email-styles.template";

export const baseTemplate = (content: string, title: string = "Dios Proveerá") => `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    ${baseStyles}
  </head>
  <body>
    <div class="container">
      ${content}
      <div class="footer">
        <p>© ${new Date().getFullYear()} Dios Proveerá. Todos los derechos reservados.</p>
      </div>
    </div>
  </body>
  </html>
`;
