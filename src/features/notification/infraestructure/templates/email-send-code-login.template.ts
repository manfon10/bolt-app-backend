import { baseTemplate } from "./email-base.template";

export const renderLogin = (dto: any): string => {
  const content = `
    <div style="padding: 20px;">
      <p style="font-weight: bold; font-size: 20px">¡Saludos ${dto.name}!</p>

      <p>Recientemente hemos recibido una solicitud para iniciar sesión. 
        Para continuar, por favor utiliza el siguiente código de verificación:</p>

      <div class="code">${dto.code}</div>

      <p>El código tiene un tiempo de 10 minutos para ser utilizado.</p>

      <p>Saludos cordiales.</p>
    </div>
  `;

  return baseTemplate(content, "Inicio de Sesión");
};
