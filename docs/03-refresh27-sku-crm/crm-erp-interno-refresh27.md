# PDS Grupo — CRM/ERP interno interconectado (formulación, 21 dic 2026)
Base: minería SKU en vivo (.com.mx 269 registros/8 categorías; Bolsa Vivero 63 claves cerradas; 3 frentes en curso), .com galería 43, PolySur filial 4 líneas. Patrones de unit economics de memoria: T.A.Y.L.O.R., RIEL, ticket/COGS/GP/CAC/LTV/payback, breakeven por fórmula, tiers.

## Sistema: un núcleo, tres superficies
PDS matriz + PolySur filial + PECSA [giro POR CONFIRMAR] comparten: catálogo maestro SKU, inventario, precios por carril, clientes, cotizaciones con folio, pedidos, producción, cobro, CFDI, WhatsApp/CRM. Website, 7Q, cotizador directo, Top 511 prospección y bot leen/escriben el mismo núcleo; nada vive en hojas sueltas.

## Módulos
1. PIM/SKU: clave canónica (BOLVIV/BOLFRST/BLSTTUB + resto), medida, calibre, material, perforación, presentación, bolsas/kg, MOQ, filial, foto, estado (activo/oculto/duplicado), anomalías marcadas (BOLVIV45/50, BOLFRST013 cal505).
2. Inventario/producción: resina virgen/reciclada, extrusión, corte, perforado, impresión/estampado, laboratorio PolySur (pruebas por lote), merma, capacidad por línea, lead time.
3. Precios/carriles: lista, mayoreo por kg (modelo Viveropack 100–300 kg compra rápida, 325+ RFQ [validar]), gobierno/RFQ, garden B2C. Precio solo publicado si validado.
4. CRM: cuentas por segmento (vivero, invernadero, distribuidor/ferretero, gobierno, garden), contactos decision maker/stakeholder, pipeline Top 511, SmartBroker-style confirmación por señales, borradores HITL (Chris/PDS envía, nunca autopilot).
5. Cotizador/7Q: diagnosticador intacto en copies → comanda con folio → asesor confirma precio final → pedido → producción → envío → cobro.
6. Cobro/factura: Openpay/tarjeta, SPEI/CoDi, split entre filiales, CFDI, webhook, conciliación. Patrón RIEL: tarifa = monto×0.9%+$2 con piso/tope [PROPUESTA interna], neto = monto − split − tarifa − CFDI − soporte.
7. Logística: envío por CP, rollo/caja/kg, rutas Morelos/nacional, entrega tienda CIVAC.
8. BI/unit economics: tablero por SKU, línea, filial, carril, cliente y vendedor.

## Unit economics (fórmulas, sin cifras inventadas)
- COGS SKU = resina (kg×precio, virgen vs reciclado) + aditivos + extrusión/corte/perforado/impresión (T.A.Y.L.O.R.: Σ rol×horas×tarifa cargada contra reloj real) + merma + empaque + laboratorio por lote.
- GP/SKU = precio carril − COGS − flete − comisión pago − CFDI/soporte. GP% y GP/kg y GP/m² según línea (bolsa por kg, malla/acolchado por m², maceta/envase por pieza).
- Ticket ponderado por carril; CAC por canal (WhatsApp, Google, directorio, prospección Top 511, gobierno); payback CAC = CAC / GP por pedido; LTV económico = GP pedido × frecuencia × vida − soporte, con churn [POR CONFIRMAR] — nunca ratio sin churn, lección v4.
- Breakeven = costos fijos mes / GP unitario ponderado; equilibrio en pedidos, kg y m². Inversión Refresh 27 [POR CONFIRMAR tras discovery], sin trasladar esquemas de otros casos.
- Tiers de servicio tipo Huayra A/B/C [PROPUESTA]: A cotización estándar, B configurador + laboratorio, C integral gobierno/institucional con RFQ, fianzas y SLA.
- Gates: ningún SKU se publica sin clave/medida/calibre/foto; ningún precio sin validación; ningún envío a cliente sin HITL; duplicados se limpian a una copia por SKU, rentados/vendidos/no vigentes se etiquetan, no se borran.

## Datos que bloquean
Precios/MOQ/stock, costo resina y merma, capacidad/lead time, giro PECSA, WhatsApp único, envío por CP, ticket/margen por línea, churn/frecuencia por segmento.
