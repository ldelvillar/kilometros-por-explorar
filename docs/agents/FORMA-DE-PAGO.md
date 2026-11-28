# Forma de pago y cancelaciones

Resumen interno de cómo cobramos los viajes. El texto legal completo está en los términos y condiciones de la web (`/terminos-y-condiciones`, secciones 4, 6 y 8).

## Cómo cobramos

1. **Propuesta.** El cliente nos cuenta su viaje y preparamos un presupuesto con el precio total. Pedir la propuesta es gratis.
2. **Precio cerrado.** El precio total incluye todos los servicios que reservamos, las tasas y nuestra gestión. Una vez aceptado, no cambia aunque suban las tarifas o el tipo de cambio. Solo cambia si el cliente pide modificaciones.
3. **Seña del 40%.** Se paga al aceptar el presupuesto. Con ella empezamos a reservar.
4. **Resto del 60%.** Se paga como máximo 30 días antes de la salida.
5. **Viajes de última hora.** Si faltan menos de 30 días para la salida, se cobra el 100% al aceptar.

Métodos de pago: transferencia bancaria o tarjeta de crédito.

## Cancelaciones

La penalización se calcula sobre el precio total, según los días que falten para la salida cuando el cliente nos avisa.

| Antelación                       | Penalización                                             |
| -------------------------------- | -------------------------------------------------------- |
| Más de 45 días                   | Ninguna, solo los gastos de proveedores no reembolsables |
| Entre 45 y 31 días               | 15%                                                      |
| Entre 30 y 20 días               | 25%                                                      |
| Entre 19 y 10 días               | 50%                                                      |
| Entre 9 y 3 días                 | 75%                                                      |
| Menos de 3 días o no presentarse | 100%                                                     |

**Circunstancias extraordinarias.** Si el cliente cancela por circunstancias inevitables y extraordinarias en el destino (un conflicto, un desastre natural), se le devuelve todo sin penalización. Lo exige la ley.

**Plazo de devolución.** Devolvemos lo que corresponda en un máximo de 14 días naturales desde la cancelación.

Recomendamos siempre al cliente un seguro de viaje con cobertura de cancelación.

## Dónde está publicado

Si cambia alguna condición, hay que actualizarla en todos estos sitios a la vez:

- Términos y condiciones: `frontend/src/pages/terminos-y-condiciones.astro`
- Preguntas frecuentes de la portada: `frontend/src/config/faqs.ts`
- Chatbot: `backend/src/data/context.md`
- Este documento
