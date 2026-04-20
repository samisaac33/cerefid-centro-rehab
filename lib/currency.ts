const formatter = new Intl.NumberFormat("es-EC", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

export function centsToUsd(value: number) {
  return formatter.format(value / 100);
}
