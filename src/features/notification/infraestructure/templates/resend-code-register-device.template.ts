import { baseTemplate } from "./email-base.template";

export const renderSendCodeRegisterDevice = (dto: any): string => {
  const content = `
    <div style="padding: 20px;">
      <p style="font-weight: bold; font-size: 20px">¡Saludos ${dto.name}!</p>

      <p>Recientemente hemos detectado un intento de inicio de sesión en un nuevo dispositivo.</p>

      <p style="font-weight: bold;">Detalles del dispositivo:</p>

      <p>📱 Cliente: ${dto.device_type}</p>
      <p>🌍 Sistema: ${dto.device_os}</p>
      ${dto.location ? `<p>📍 Ubicación: ${dto.location}</p>` : ""}

      <p>Para confirmar que eres tú, usa el siguiente código de verificación:</p>

      <div class="code">${dto.code}</div>

      <p>El código tiene un tiempo de 5 minutos para ser utilizado.</p>

      <p>Si no intentaste iniciar sesión, ignora este mensaje o cambia tu contraseña.</p>

      <p>Saludos cordiales.</p>
    </div>
  `;

  return baseTemplate(content, "Verificación de Dispositivo");
};
