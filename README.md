# proyecto-billetara-digital

# 📖 Billetera Digital

Una aplicación sencilla en **JavaScript** que simula una billetera digital.  
Permite registrar ingresos, realizar retiros/compras, consultar el saldo disponible y visualizar el historial de ingresos.

---

## 🚀 Características principales
- Solicita el nombre del usuario y le da la bienvenida.
- Registro de **ingresos** con descripción y monto.
- Registro de **gastos/retiros**, validando que exista saldo suficiente.
- Cálculo automático del **saldo disponible**.
- Visualización del **historial de ingresos**.
- Interacción mediante ventanas emergentes (`alert` y `prompt`).

---

## 🛠️ Tecnologías utilizadas
- **Lenguaje:** JavaScript (ES6+)
- **Entorno de ejecución:** Navegador web (usa `alert` y `prompt`)

---

## 📂 Estructura del código
- **Clase `Billetera`**
  - `constructor(nombre, ingresos, gastos)`: inicializa la billetera con el nombre del usuario y listas vacías.
  - `mostrarSaldo()`: calcula ingresos - gastos y muestra el saldo disponible.
  - `mostrarHistorial()`: lista todas las operaciones de ingresos registradas.
  - `transaccion(tipo)`: permite registrar ingresos o retiros, validando descripción, monto y saldo.

- **Flujo principal**
  - Se crea una instancia de `Billetera`.
  - Se muestra un menú de opciones:
    1. Ingresar dinero  
    2. Realizar una compra o retiro  
    3. Mostrar saldo actual  
    4. Mostrar historial de ingresos  
    0. Salir  

---

## ▶️ Ejecución
1. Copia el código en un archivo `index.html` dentro de una etiqueta `<script>`.
2. Abre el archivo en tu navegador.
3. Interactúa con la aplicación mediante las ventanas emergentes.

Ejemplo de inicio:
```javascript
alert("Bienvenido a mi billetera digital");
let nombre = prompt("¿Cual es tu nombre?");
alert(`Bienvenido ${nombre} a tu billetera digital`);
