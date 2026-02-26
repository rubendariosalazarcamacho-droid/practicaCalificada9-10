import { facturas } from "./utilities";

console.log(facturas.length)

/**
 * @description Dentro  de una funcion llamada todos: itera el array facturas e  imprime en consola cada uno de los objetos que se encuentran dentro del array. 
 */
const todos = () => {
    cuerpoTabla.innerHTML= ""
    facturas.forEach((factura) => {
        //console.log(factura)
         fila(factura)

    })
}
//todos()
/**
* @description Dentro  de una funcion llamada pendientes: itera el array facturas e  imprime en consola cada uno de los objetos cuyo estado sea igual a pendiente 
*/
const pendientes = () => {
    cuerpoTabla.innerHTML= ""
    facturas.forEach((factura) => {
        if (factura.estado === "pendiente") {
            //console.log(factura)
             fila(factura)
        }
    })
}
//pendientes()

/**
* @description Dentro  de una funcion llamada pagadas: itera el array facturas e  imprime en consola cada uno de los objetos cuyo estado sea igual a pagadas 
*/
const pagadas = () => {
    cuerpoTabla.innerHTML= ""
    facturas.forEach((factura) => {
        if (factura.estado === "pagada") {
            //console.log(factura)
            fila(factura)
        }
    })
}
//pagadas()

/**
 * @description En el html encontraras un  ul que contiene tres li.  A cada uno de esos li agregaras un escuchador de evento click y utilizaras las fuciones creadas en los pasos anteriores.
 *  
 */
const todasFacturas = document.querySelector("#todos")
const pendientesFacturas = document.querySelector("#pendientes")
const pagadasFacturas = document.querySelector("#pagada")

todasFacturas.addEventListener("click", todos)
pendientesFacturas.addEventListener("click", pendientes)
pagadasFacturas.addEventListener("click", pagadas)

/**
 * @description Este punto constara de varias partes:
 * 1. Utiliza querySelector para seleccionar el tbody del table en el html;
 * 2. En el html encontraras un table que contiene un thead y un tbody. Copia el primer elemento tr del tbody;
 * 3. En el js crea una funcion llamada fila que reciba un objeto como parametro. Dentro de la funcion crea una variable llamada template_fila y asignale utilizando comillas invertidas el valor copiado en el paso 1.
 * Utiliza ${value} para reemplazar los valores del objeto en el template.
 * 4. Utiliza innerHTML para agregar la fila al tbody del table. Recuerda utilizar += para agregar la fila al final del tbody.
 */

const cuerpoTabla = document.querySelector("#cuerpoTabla")
console.log(cuerpoTabla)

const fila = (factura) => {
    let template_fila = `
        <tr>
            <td>${factura.numeroFactura}</td>
            <td>${factura.descripcion}</td>
            <td style="color: ${factura.estado==="pagada" ? '#00ce00' : '#ff0000'};">${factura.estado}</td>
            <td>${factura.fecha}</td>
            <td>${factura.estado === "pagada" ? '<button class="action">Del</button>' : "N/A"} </td>            
        </tr>
    `
    cuerpoTabla.innerHTML += template_fila
}

/**
 * @description En las funciones creadas en el paso 1, 2 y 3, sustituye los console.log por la funcion fila y pasa el objeto correspondiente.
 * Nota: Antes del iterador (ciclo for) utiliza innerHTML para limpiar el contenido del tbody.
 */ 
        // EN ESTE PUNTO FUI A LAS FUNCIONES Y DENTRO DEL FOR EJECUTÉ LA FUNCION fila() del punto anterior dandole como parámetro el objeto
        // (factura) que se estaba iterando en el FOR 


