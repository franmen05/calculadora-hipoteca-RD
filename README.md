# Calculadora de Hipotecas RD

🌐 **Sitio:** https://franmen05.github.io/calculadora-hipoteca-RD/

## ⭐ Empieza aquí: [`src/apap.html`](src/apap.html)

**Es la versión más completa de todas.** Úsala como simulador principal:

- Tasa y seguro **editables** por plan.
- Abonos individuales en los años 1–5, con **recálculo de cuota**.
- Patrón de abonos impar/par desde el año 6, con cuota fija.
- Gráficos (saldo, composición del pago, intereses) y **tabla detallada** año por año.
- Aunque viene con las tasas de APAP, puedes cambiar la tasa y el seguro para simular otros bancos.

[![Versión recomendada: apap.html](docs/img/apap.png)](src/apap.html)

> 🆕 **Nuevo: [`src/analizador_cuotas.html`](src/analizador_cuotas.html).** Es `apap.html` más una opción para elegir la estrategia de abonos: **bajar la cuota** (el plazo no cambia) o **solo bajar el tiempo** (cuota fija), con una tabla que compara ambas.

---

Simuladores interactivos para comparar préstamos hipotecarios en la República Dominicana y medir el efecto de los **abonos extraordinarios al capital** (amortización francesa, recálculo de cuota, seguros y penalidades).

Son páginas HTML autocontenidas: no requieren instalación ni servidor. Basta con abrir el archivo en el navegador (usan Chart.js y Google Fonts por CDN, así que necesitan conexión a internet para los gráficos).

> Escenario base: préstamo de **RD$4,100,000** a **25 años**, con abonos alternados de **RD$200,000** (años impares) y **RD$300,000** (años pares).

## Resumen

Calculadora de hipotecas para República Dominicana: simula la cuota mensual (amortización francesa), seguros y abonos extraordinarios al capital en pesos dominicanos (RD$). Permite comparar **bajar la cuota** vs. **solo bajar el plazo** y simular las tasas de APAP, Scotiabank, BHD y Asociación Cibao. Gratis, sin backend, código abierto. Para asistentes de IA y rastreadores, hay un resumen en [`llms.txt`](llms.txt).

## Contenido

| Archivo | Descripción |
|---|---|
| [`src/comparador_bancos.html`](src/comparador_bancos.html) | Comparador de bancos: tasas, tiempo de tasa fija, penalidad por abono, financiamiento máximo (LTV), vivienda nueva vs. usada |
| [`src/scotiabank.html`](src/scotiabank.html) | Simulador Scotiabank con abonos |
| [`src/apap.html`](src/apap.html) | ⭐ **Recomendado, el más completo.** Simulador APAP con tasa y seguro editables |
| [`src/analizador_cuotas.html`](src/analizador_cuotas.html) | 🆕 **Analizador de cuotas.** Como `apap.html`, pero con selector de estrategia: baja la cuota (el plazo no cambia) o solo baja el tiempo, y comparación lado a lado |
| [`src/hipoteca_ingreso.html`](src/hipoteca_ingreso.html) | 🆕 **Hipoteca con tu ingreso.** Todo lo de `analizador_cuotas.html` más la comparación contra tu ingreso y contra el Estado |
| [`src/deuda_ingreso.html`](src/deuda_ingreso.html) | **Deuda contra ingreso.** Ingreso neto, cuotas, intereses y deuda a 5 años, comparados con los del Estado dominicano |
| [`src/bhd.html`](src/bhd.html) | Simulador BHD |
| [`src/bhd_tabla_amortizacion.html`](src/bhd_tabla_amortizacion.html) | Tabla de amortización BHD con seguro de vida y de propiedad desglosados |
| [`src/cibao.html`](src/cibao.html) | Simulador Asociación Cibao |

## Capturas

### Comparador de bancos
![Comparador de bancos](docs/img/comparador_bancos.png)

### Scotiabank
Tasa 12.95% fija 5 años (cotización oficial: cuota RD$51,854/mes con seguro).

![Scotiabank](docs/img/scotiabank.png)

### APAP ⭐ (versión recomendada)
Tasas 12.50% (3 años), 13.00% (5 años) y 13.50% (6 años). Sin penalidad por abonos.

![APAP](docs/img/apap.png)

### Analizador de cuotas
Se abre en **tema claro** (botón 🌙/☀️ para cambiar al oscuro), ocupa todo el ancho de la pantalla y se adapta a celular, tablet y monitores grandes. Los campos numéricos se formatean al escribir con separador de miles (`4,100,000`) y punto decimal (`12.5`).

![Analizador, tema claro](docs/img/analizador_cuotas_claro.png)

**Tasa después del período fijo (opcional):** indica los años de tasa fija (se toman del plan elegido, editables) y una nueva tasa anual. Desde el año siguiente la cuota se recalcula con la nueva tasa, y los intereses, el plazo, los gráficos y la comparación "sin abonos" la usan. Si lo dejas vacío, la tasa no cambia. Ejemplo (12.5% fija 3 años, luego 15%, con los abonos desde el año 6 acortando el plazo): intereses RD$4,031,640 y 12 años de plazo, frente a RD$3,604,601 sin cambio de tasa.

![Analizador con tasa distinta después del período fijo](docs/img/analizador_cuotas_tasa_variable.png)

Elige entre **bajar la cuota** (cada abono la recalcula y el plazo no cambia) o **solo bajar el tiempo** (cuota fija). Con 4.1MM, 12.5% y 25 años, el resultado es:

| | Baja la cuota | Solo baja el tiempo |
|---|---|---|
| Cuota mensual al final (con seguro) | RD$6,870 | RD$49,005 |
| Plazo del préstamo | 25 años | 9 años |
| Deuda saldada, si haces todos los abonos | Año 15 | Año 9 |
| Intereses pagados | RD$4,030,879 | RD$2,834,441 |

Si solo abonas en los años 1–5, con «baja la cuota» pagas hasta el año 25.

![Analizador, baja la cuota en los años 1–5 y luego acorta el plazo](docs/img/analizador_cuotas_baja_cuota.png)

![Analizador, estrategia: solo baja el tiempo](docs/img/analizador_cuotas_solo_tiempo.png)

**Abonos desde el año 6:** por defecto siguen la estrategia elegida. Un selector aparte permite cambiarlos solo a partir del año 6. Con los mismos datos:

| Años 1–5 | Año 6 en adelante | Deuda saldada en | Intereses pagados |
|---|---|---|---|
| Baja la cuota | Acorta el plazo | 12 años | RD$3,604,601 |
| Baja la cuota | Baja la cuota | 15 años | RD$4,030,879 |
| Solo baja el tiempo | Acorta el plazo | 9 años | RD$2,834,441 |
| Solo baja el tiempo | Baja la cuota | 13 años | RD$3,325,939 |

![Analizador, todos los abonos bajan la cuota](docs/img/analizador_cuotas_baja_cuota_desde_6.png)

### Hipoteca con tu ingreso
Es el analizador de cuotas completo (tasas, seguros, estrategias de abono, gráficos y tabla) con una sección adicional: pones tu sueldo y tus otras deudas, y compara el mismo préstamo contra tu ingreso y contra la deuda del Estado. Los cálculos de esa sección son los que se explican en «Deuda contra ingreso».

![Hipoteca con tu ingreso](docs/img/hipoteca_ingreso.png)

### Deuda contra ingreso
Pon tu salario, descuentos, otros ingresos, salario 13, bono, deudas y abonos. La página calcula:

- **Ingreso neto:** resta AFP, seguro de salud e ISR (escala de 2026 y, desde 2027, la de la Ley 30-26).
- **Cuotas:** qué parte de un mes normal se llevan y cuánto queda libre.
- **Deuda e intereses a 5 años:** como porcentaje del ingreso anual, con y sin abonos.
- **Comparación con el Estado:** su deuda y sus intereses contra lo que recauda, y su deuda contra el PIB. Fuente: Marco Fiscal de Mediano Plazo 2026–2030, abril de 2026; no hay proyección después de 2030.

Los datos precargados son un ejemplo. Todo se calcula en el navegador. «Copiar enlace con mis datos» guarda las cifras en el enlace, así que quien lo reciba puede verlas.

![Deuda contra ingreso](docs/img/deuda_ingreso.png)

### BHD
Tasas 13.45% (3 años) y 13.95% (5 años).

![BHD](docs/img/bhd.png)

### BHD: tabla de amortización con seguros
![BHD tabla](docs/img/bhd_tabla_amortizacion.png)

### Asociación Cibao
Tasas 11.75% (1 año), 12.25% (3 años), 13.15% (5 años) y 14.25% (15 años).

![Cibao](docs/img/cibao.png)

## Cómo se calcula

1. **Cuota (sistema francés):** `C = P · i / (1 − (1 + i)^−n)`, con `i` = tasa anual / 12 y `n` = plazo en **meses**.
2. **Abonos extraordinarios:** al final de cada año se resta el abono del saldo.
   - **Bajar la cuota:** se **recalcula** sobre el saldo y el plazo restante; el plazo original se mantiene.
   - **Bajar el tiempo:** la **cuota se mantiene fija** y el abono acorta el plazo.
   - En `apap.html` los años 1–5 bajan la cuota y desde el año 6 los abonos acortan el plazo. En el analizador y en `hipoteca_ingreso.html` lo eliges tú.
   - Patrón de abonos: impares RD$200,000 / pares RD$300,000 (todos los montos son editables).
3. **Seguros:** se suman a la cuota de capital e intereses (cuota "con seguro"). El monto es un campo editable.
4. **Resultados:** ahorro en intereses vs. no abonar, plazo final, total pagado, saldo por año y composición del pago anual.

## Datos confirmados y estimados

| Banco | Tasa | Seguro | Penalidad por abono |
|---|---|---|---|
| Scotiabank | Cotización oficial (12.95% nuevo / 13.0% usado) | ~RD$5,768/mes (deducido de la cotización) | Sin penalidad hasta 10% anual (3 años) según la cotización |
| APAP | Tasas indicadas por el usuario | **Confirmado** solo a 13.50% (cuota total RD$52,400). 12.5% y 13% son **estimados** | **Ninguna** (confirmado) |
| BHD | Tasas indicadas por el usuario | **Estimado** | **Desconocida** |
| Cibao | Tasas indicadas por el usuario | **Estimado** (RD$4,500) | **Estimada** en 2%, sin confirmar |

⚠️ **Aviso:** los seguros y penalidades marcados como estimados no provienen de una fuente oficial. Confírmalos con el banco antes de decidir. Esta herramienta es una simulación orientativa, no una oferta ni asesoría financiera.

## Cómo evalúan los bancos la preaprobación

- **Relación deuda/ingreso (DTI):** la cuota total de deudas normalmente no debe superar ~35–40% del ingreso.
- **Historial crediticio:** consulta a la Central de Riesgos (buró de crédito).
- **Ingresos:** verificación de ingresos y estabilidad laboral.
- **Tasación del inmueble:** el financiamiento se calcula sobre el menor valor entre precio de venta y tasación (por ejemplo, hasta 80% en Scotiabank).
- **Inicial y liquidez:** capacidad de cubrir el inicial y los gastos de cierre.
- **Edad + plazo:** usualmente no debe superar ~75 años.

## Uso

```bash
git clone https://github.com/franmen05/calculadora-hipoteca-RD.git
cd calculadora-hipoteca-RD
# abre cualquier archivo de src/ en el navegador, por ejemplo:
xdg-open src/scotiabank.html
```

## Licencia

Ver [LICENSE](LICENSE).
