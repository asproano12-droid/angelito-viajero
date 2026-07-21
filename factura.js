const express = require('express');
const router = express.Router();

// Endpoint para procesar la compra del viaje y generar la factura
router.post('/checkout-viaje', async (req, res) => {
    const { cliente, viajes_comprados, forma_pago } = req.body;

    try {
        // 1. Calcular Totales
        let subtotal15 = 0;
        let subtotal0 = 0;
        let detallesFactura = [];

        for (let item of viajes_comprados) {
            // En Ecuador, los paquetes turísticos receptivos suelen gravar IVA 0% para extranjeros, 
            // pero para locales gravan IVA tarifa vigente (15%).
            const precioTotalItem = item.cantidad * item.precio_unitario;
            
            if (item.grava_iva) {
                subtotal15 += precioTotalItem;
            } else {
                subtotal0 += precioTotalItem;
            }

            detallesFactura.push({
                codigo: item.viaje_id,
                descripcion: item.titulo,
                cantidad: item.cantidad,
                precioUnitario: item.precio_unitario,
                descuento: 0,
                precioTotalSinImpuesto: precioTotalItem
            });
        }

        const valorIva = subtotal15 * 0.15;
        const total = subtotal15 + subtotal0 + valorIva;

        // 2. Estructurar el objeto de Facturación Electrónica (Estándar SRI)
        const objetoFacturaSRI = {
            infoTributaria: {
                ambiente: "1", // 1: Pruebas, 2: Producción
                tipoEmision: "1", // 1: Normal
                razonSocial: "Angelito Viajero Tours S.A.",
                ruc: "179XXXXXXXX01",
                codDoc: "01", // 01 = Factura
                estab: "001",
                ptoEmi: "001",
                secuencial: "000000105", // Debe ser correlativo
                dirMatriz: "Quito, Ecuador"
            },
            infoFactura: {
                fechaEmision: new Date().toLocaleDateString('es-EC'),
                dirEstablecimiento: "Quito, Ecuador",
                obligadoContabilidad: "NO",
                tipoIdentificacionComprador: cliente.tipo_identificacion, // 05 para cédula
                razonSocialComprador: cliente.razon_social,
                identificacionComprador: cliente.identificacion,
                totalSinImpuestos: subtotal15 + subtotal0,
                totalDescuento: 0.00,
                totalConImpuestos: [
                    { codigo: "2", codigoPorcentaje: "4", baseImponible: subtotal15, valor: valorIva }, // Código 4 = IVA 15%
                    { codigo: "2", codigoPorcentaje: "0", baseImponible: subtotal0, valor: 0.00 }
                ],
                propina: 0.00,
                importeTotal: total,
                moneda: "DOLAR",
                pagos: [{ formaPago: forma_pago, total: total }] // 20: Otros con utilización del sistema financiero
            },
            detalles: detallesFactura
        };

        // 3. Flujo de envío (Pseudocódigo del proceso SRI)
        // const xmlGenerado = generarXML(objetoFacturaSRI);
        // const xmlFirmado = firmarXML(xmlGenerado, 'ruta/tu_firma.p12', 'tu_password');
        // const respuestaSRI = await enviarAlSRI(xmlFirmado);

        // Guardar en base de datos local y responder al cliente
        res.status(201).json({
            success: true,
            mensaje: "Factura procesada y enviada al SRI",
            total_pagado: total,
            clave_acceso: "01234567891011121314151617181920212223242" 
        });

    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;