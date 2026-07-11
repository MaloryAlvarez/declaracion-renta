document.addEventListener("DOMContentLoaded", () => {


    // =====================================
    // CONSULTA VENCIMIENTO DECLARACIÓN RENTA
    // =====================================

    const boton = document.getElementById("btnConsultar");
    const resultado = document.getElementById("resultadoConsulta");


    const calendario = [

        {inicio:1, fin:2, fecha:"12 de agosto de 2026"},
        {inicio:3, fin:4, fecha:"13 de agosto de 2026"},
        {inicio:5, fin:6, fecha:"14 de agosto de 2026"},
        {inicio:7, fin:8, fecha:"18 de agosto de 2026"},
        {inicio:9, fin:10, fecha:"19 de agosto de 2026"},
        {inicio:11, fin:12, fecha:"20 de agosto de 2026"},
        {inicio:13, fin:14, fecha:"21 de agosto de 2026"},
        {inicio:15, fin:16, fecha:"24 de agosto de 2026"},
        {inicio:17, fin:18, fecha:"25 de agosto de 2026"},
        {inicio:19, fin:20, fecha:"26 de agosto de 2026"},
        {inicio:21, fin:22, fecha:"27 de agosto de 2026"},
        {inicio:23, fin:24, fecha:"28 de agosto de 2026"},
        {inicio:25, fin:26, fecha:"31 de agosto de 2026"},
        {inicio:27, fin:28, fecha:"1 de septiembre de 2026"},
        {inicio:29, fin:30, fecha:"2 de septiembre de 2026"},
        {inicio:31, fin:32, fecha:"3 de septiembre de 2026"},
        {inicio:33, fin:34, fecha:"4 de septiembre de 2026"},
        {inicio:35, fin:36, fecha:"7 de septiembre de 2026"},
        {inicio:37, fin:38, fecha:"8 de septiembre de 2026"},
        {inicio:39, fin:40, fecha:"9 de septiembre de 2026"},
        {inicio:41, fin:42, fecha:"10 de septiembre de 2026"},
        {inicio:43, fin:44, fecha:"11 de septiembre de 2026"},
        {inicio:45, fin:46, fecha:"14 de septiembre de 2026"},
        {inicio:47, fin:48, fecha:"15 de septiembre de 2026"},
        {inicio:49, fin:50, fecha:"16 de septiembre de 2026"},
        {inicio:51, fin:52, fecha:"17 de septiembre de 2026"},
        {inicio:53, fin:54, fecha:"18 de septiembre de 2026"},
        {inicio:55, fin:56, fecha:"21 de septiembre de 2026"},
        {inicio:57, fin:58, fecha:"22 de septiembre de 2026"},
        {inicio:59, fin:60, fecha:"23 de septiembre de 2026"},
        {inicio:61, fin:62, fecha:"24 de septiembre de 2026"},
        {inicio:63, fin:64, fecha:"25 de septiembre de 2026"},
        {inicio:65, fin:66, fecha:"28 de septiembre de 2026"},
        {inicio:67, fin:68, fecha:"1 de octubre de 2026"},
        {inicio:69, fin:70, fecha:"2 de octubre de 2026"},
        {inicio:71, fin:72, fecha:"5 de octubre de 2026"},
        {inicio:73, fin:74, fecha:"6 de octubre de 2026"},
        {inicio:75, fin:76, fecha:"7 de octubre de 2026"},
        {inicio:77, fin:78, fecha:"8 de octubre de 2026"},
        {inicio:79, fin:80, fecha:"9 de octubre de 2026"},
        {inicio:81, fin:82, fecha:"13 de octubre de 2026"},
        {inicio:83, fin:84, fecha:"14 de octubre de 2026"},
        {inicio:85, fin:86, fecha:"15 de octubre de 2026"},
        {inicio:87, fin:88, fecha:"16 de octubre de 2026"},
        {inicio:89, fin:90, fecha:"19 de octubre de 2026"},
        {inicio:91, fin:92, fecha:"20 de octubre de 2026"},
        {inicio:93, fin:94, fecha:"21 de octubre de 2026"},
        {inicio:95, fin:96, fecha:"22 de octubre de 2026"},
        {inicio:97, fin:98, fecha:"23 de octubre de 2026"},
        {inicio:99, fin:99, fecha:"26 de octubre de 2026"},
        {inicio:0, fin:0, fecha:"26 de octubre de 2026"}

    ];



    if(boton){

        boton.addEventListener("click", () => {


            const cedula = document.getElementById("cedula").value.trim();



            if(cedula === "" || cedula.length < 5){

                resultado.innerHTML = `
                <div class="resultado-card">
                    <h3>⚠️ Ingresa un número de identificación válido.</h3>
                </div>`;

                return;
            }



            const ultimos = parseInt(cedula.slice(-2));



            const registro = calendario.find(item => {


                if(item.fin === 0 && ultimos === 0){
                    return true;
                }


                return ultimos >= item.inicio && ultimos <= item.fin;

            });



            if(!registro){

                resultado.innerHTML = `
                <div class="resultado-card">
                    <h3>No fue posible encontrar la fecha.</h3>
                </div>`;

                return;

            }



            const mensaje = encodeURIComponent(
                `Hola Malory, consulté mi vencimiento en tu aplicación. Mi identificación termina en ${cedula.slice(-2)} y mi fecha límite para presentar la declaración de renta es el ${registro.fecha}. Quiero recibir asesoría para realizar mi declaración.`
            );



            resultado.innerHTML = `

            <div class="resultado-card">

                <h3>✅ Consulta realizada correctamente</h3>

                <p>
                Últimos dos dígitos de identificación:
                </p>

                <h2>${cedula.slice(-2)}</h2>


                <p>
                La fecha límite para presentar tu declaración es el:
                </p>

                <h2>${registro.fecha}</h2>


                <a class="btn-whatsapp"
                href="https://wa.me/573008123095?text=${mensaje}"
                target="_blank">

                💬 Solicitar asesoría con MaloryTax

                </a>


            </div>

            `;


        });


    }





    // =====================================
    // CALCULADORA ¿DEBO DECLARAR?
    // =====================================


    const btnDeclarar = document.getElementById("btnDeclarar");
    const resultadoDeclarar = document.getElementById("resultadoDeclarar");

// FORMATO PESOS COLOMBIANOS

function formatoPesos(input){

    input.addEventListener("input", function(){

        let valor = this.value.replace(/\D/g,'');


        if(valor !== ""){

            this.value = new Intl.NumberFormat("es-CO").format(valor);

        }

    });

}


const campoPatrimonio = document.getElementById("patrimonio");
const campoIngresos = document.getElementById("ingresos");
const campoConsumos = document.getElementById("consumos");


if(campoPatrimonio) formatoPesos(campoPatrimonio);
if(campoIngresos) formatoPesos(campoIngresos);
if(campoConsumos) formatoPesos(campoConsumos);

function agregarSignoPeso(input){

    input.addEventListener("blur", function(){

        if(this.value !== ""){

            this.value = "$ " + this.value;

        }

    });


    input.addEventListener("focus", function(){

        this.value = this.value.replace("$ ","");

    });

}


if(campoPatrimonio) agregarSignoPeso(campoPatrimonio);
if(campoIngresos) agregarSignoPeso(campoIngresos);
if(campoConsumos) agregarSignoPeso(campoConsumos);

    if(btnDeclarar){


        btnDeclarar.addEventListener("click", () => {



const patrimonio = Number(
    document.getElementById("patrimonio").value.replace(/\D/g,'')
);

const ingresos = Number(
    document.getElementById("ingresos").value.replace(/\D/g,'')
);

const consumos = Number(
    document.getElementById("consumos").value.replace(/\D/g,'')
);


            if(
                patrimonio === 0 &&
                ingresos === 0 &&
                consumos === 0
            ){

                resultadoDeclarar.innerHTML = `
                <div class="resultado-card">
                    <h3>⚠️ Ingresa los valores para realizar la consulta.</h3>
                </div>`;

                return;

            }



            const TOPE_PATRIMONIO = 224094999;
            const TOPE_INGRESOS = 69717999;
            const TOPE_CONSUMOS = 69717999;



let motivos = [];


if(patrimonio > TOPE_PATRIMONIO){
    motivos.push("patrimonio bruto");
}


if(ingresos > TOPE_INGRESOS){
    motivos.push("ingresos brutos");
}


if(consumos > TOPE_CONSUMOS){
    motivos.push("consumos, compras o consignaciones");
}


let debeDeclarar = motivos.length > 0;




            if(debeDeclarar){


                resultadoDeclarar.innerHTML = `

                <div class="resultado-card">

                <h3>⚠️ De acuerdo con los datos ingresados, podrías estar obligado a declarar renta</h3>

                <p>
                Según la información ingresada, superas los siguientes criterios para declarar renta:
                </p>
<br>

<strong>${motivos.join(", ")}</strong></p>






                </div>

                `;


            }else{


                resultadoDeclarar.innerHTML = `

                <div class="resultado-card">

                <h3>✅ Según la información ingresada, no superarías los topes para declarar renta</h3>



                </div>

                `;


            }



        });


    }


});