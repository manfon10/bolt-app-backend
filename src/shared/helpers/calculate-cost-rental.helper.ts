export const calculateRentalPrice = (start_date: Date, end_date: Date) => {
  const HORA = 60;

  const diffMin = Math.floor((end_date.getTime() - start_date.getTime()) / 1000 / HORA);

  let cost = 2500;

  if (diffMin <= HORA) {
    return cost;
  }

  if (diffMin <= 120) {
    return cost + 2500;
  }

  const minutosExtras = diffMin - 120;

  const horasAdicionales = Math.ceil(minutosExtras / HORA);

  return cost + 2500 + horasAdicionales * 1000;
};
