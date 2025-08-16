


// SECCION: 1 = Funcion inicio
// SECCION: 2 = Ocultar pantallas
// SECCION: 3 = Mostrar pantallas
// SECCION: 4 = Actualizar
// SECCION: 5 = Agregar (Empresa y Reclamo)
// SECCION: 6 = Cargar datos a pantalla (Empresas ingresadas, combo de empresas, reclamo al html,
//              msj de que no hay reclamos ingresados, total de empresas,
//                       )
// SECCION: 7 = BOTONES
// SECCION: 8 = FILTRADOS 
// SECCION: 9 = METODOS DE BUSQUEDA (BUSCADOR)
// SECCION: 10 = ADICIONALES

window.addEventListener("load", inicio);

let sistema = new Sistema();

// SECCION 1: INICIO 
function inicio(){
  document.getElementById("mostrarGestionReclamos").addEventListener("click", mostrarGestionReclamos);
  document.getElementById("btnFormReclamo").addEventListener("click", mostrarAgregarReclamo);
  document.getElementById("mostrarReclamosIngresados").addEventListener("click", mostrarReclamosIngresados);
  document.getElementById("mostrarEstadisticas").addEventListener("click", mostrarEstadisticas);
  document.getElementById("mostrarAgregarEmpresa").addEventListener("click", mostrarAgregarEmpresa);
  document.getElementById("btnStar").addEventListener("click", botonStar);
  document.getElementById("btnAgregarEmpresa").addEventListener("click", agregarEmpresa);
  document.getElementById("btnAgregarReclamo").addEventListener("click", agregarReclamo);
  document.getElementById("idDecreciente").addEventListener("click", tablaDecreciente);
  document.getElementById("idCreciente").addEventListener("click", tablaCreciente);
  document.getElementById("btnBuscador").addEventListener("click", pienso);
  
  botonStar();
  msjNoHayReclamos();
  pienso();
  mostrarGestionReclamos();
}

// SECCION 2: OCULTAR 
// OCULTAR SECCION 
function ocultarSections(){
  document.getElementById("idGestionReclamos").style.display = "none";
  document.getElementById("idAgregarReclamo").style.display = "none";
  document.getElementById("idReclamosIngresados").style.display = "none";
  document.getElementById("idEstadisticas").style.display = "none";
  document.getElementById("idAgregarEmpresa").style.display = "none";
}

// SECCION 3: MOSTRAR PANTALLAS 
// MOSTRAR GESTION RECLAMOS 
function mostrarGestionReclamos(){
  ocultarSections();
  document.getElementById("idGestionReclamos").style.display = "block";
}

// MOSTRAR RECLAMOS INGRESADOS 
function mostrarReclamosIngresados(){
  ocultarSections();
  document.getElementById("idReclamosIngresados").style.display = "block";
}

// MOSTRAR ESTADISTICAS  
function mostrarEstadisticas(){
  ocultarSections();
  document.getElementById("idEstadisticas").style.display = "block";
}

// MOSTRAR AGREGAR EMPRESA 
function mostrarAgregarEmpresa(){
  ocultarSections();
  document.getElementById("idAgregarEmpresa").style.display = "block";
}

// MOSTRAR AGREGAR RECLAMO 
function mostrarAgregarReclamo(){
  if(sistema.cantEmpresas()>0){
    ocultarSections();
    document.getElementById("idAgregarReclamo").style.display = "block";
  }
  else{
    alert("Debe ingresar una empresa")
  }
}

// SECCION 4: ACTUALIZAR 
// ACTUALIZAR 
function actualizar(){
  cargarBotones();
  cargarListaSinReclamos();
  cargarTabla();
  cargarCombo();
  cargarListaTotalEmpresas();
  promedio();
  botonStar();
  rubroMasReclamos();
  msjNoHayReclamos();
}

// SECCION 5: AGREGAR 
// AGREGAR EMPRESA 
function agregarEmpresa() {
  if (document.getElementById("idFormAddEmp").reportValidity()){
    let nombre = inicialesMayusculas(document.getElementById("empresaNombre").value);
    let direccion = inicialesMayusculas(document.getElementById("empresaDireccion").value);
    let rubro = inicialesMayusculas(document.getElementById("inpRubro").value);
    let reclamos = 0;
    if(!sistema.estaEmpresa(nombre)){
      sistema.agregarEmpresa(new Empresa(nombre, direccion, rubro, reclamos));
      document.getElementById("idFormAddEmp").reset();
      actualizar();
    }
    else{
      alert("Ya existe esta empresa");
    }
  }
}

// AGREGAR RECLAMO A LA LISTA (TABLA DE VISUALIZACION) 
function agregarReclamo(){
  if (document.getElementById("idFormAddRec").reportValidity()){
    let nombre = inicialesMayusculas(document.getElementById("inpNombre").value);
    let nombreEmpresa = document.getElementById("inpEmpresa").value;
    let titulo = inicialesMayusculas(document.getElementById("txtReclamo").value);
    let desc = primerMayuscula(document.getElementById("inpReclamo").value);

    let objEmp = sistema.llamarObjEmp(nombreEmpresa);
    objEmp = sistema.modificarEmpresa(nombreEmpresa)

    let idUnicoReclamos = sistema.cantReclamos();
    let cantidad = 0;

    sistema.agregarReclamo(new Reclamo(nombre, objEmp, titulo, desc, idUnicoReclamos, cantidad));
    document.getElementById("idFormAddRec").reset();
    agregarContenedorReclamo(nombre, nombreEmpresa, titulo, desc, idUnicoReclamos, cantidad);
    actualizar();
  }  
}

// SECCION 6: CARGAR DATOS A PANTALLA 
// CARGAR TABLA (EMPRESAS INGRESADAS) CON ORDEN SEGUN EL RADIO BOTON ESTE SELECCIONADO
function cargarTabla() {
  let botonCreciente = document.getElementById("idCreciente");
  let botonDecreciente = document.getElementById("idDecreciente");

  if (botonCreciente.checked) {
    let datos = sistema.ordenCrecienteTodas();
    let tabla = document.getElementById("idTablaEmpresa");
    let tbody = tabla.getElementsByTagName("tbody")[0];
    tbody.innerHTML = "";
  
    for (let elem of datos) {
      let fila = tbody.insertRow();
      let celda1 = fila.insertCell();
      celda1.innerHTML = elem.nombre;
      let celda2 = fila.insertCell();
      celda2.innerHTML = elem.direccion;
      let celda3 = fila.insertCell();
      celda3.innerHTML = elem.rubro;
      let celda4 = fila.insertCell();
      celda4.innerHTML = elem.reclamos;
    }
  }
  else if (botonDecreciente.checked) {
    let datos = sistema.ordenDecrecienteTodas();
    let tabla = document.getElementById("idTablaEmpresa");
    let tbody = tabla.getElementsByTagName("tbody")[0];
    tbody.innerHTML = "";
  
    for (let elem of datos) {
      let fila = tbody.insertRow();
      let celda1 = fila.insertCell();
      celda1.innerHTML = elem.nombre;
      let celda2 = fila.insertCell();
      celda2.innerHTML = elem.direccion;
      let celda3 = fila.insertCell();
      celda3.innerHTML = elem.rubro;
      let celda4 = fila.insertCell();
      celda4.innerHTML = elem.reclamos;
    }    
  }
}

// CARGAR COMBO DE EMPRESAS CARGADAS 
function cargarCombo(){
  let combo = document.getElementById("inpEmpresa");
  combo.innerHTML = "";
  let datos = sistema.todasLasEmpresas();
  for(let elem of datos){
    let nodo = document.createElement("option");
    let nodoTexto = document.createTextNode(elem.nombre);
    nodo.appendChild(nodoTexto);
    combo.appendChild(nodo);
  }
}

// CARGAR RECLAMO AL HTML (PANTALLA DE RECLAMOS)
function agregarContenedorReclamo(nombre, nombreEmpresa, titulo, desc, idUnicoReclamos, cantidad) {

  let reclamoHtml = document.createElement("article");
  reclamoHtml.className = "contenedorReclamos";

  let nroRec = idUnicoReclamos +1;

  let nodo = document.createElement("h4");
  let nodoT = document.createTextNode("Reclamo No. "+nroRec);
  nodo.appendChild(nodoT);
  reclamoHtml.appendChild(nodo);

  let divReclamos = document.createElement("div");
  divReclamos.className = "divReclamos";

  let usuario = document.createElement("p");
  usuario.className = "pContenedor";
  usuario.textContent = `${nombre}: `;

  let spanUsuario = document.createElement("span");
  spanUsuario.className = "spanUser";
  spanUsuario.textContent = titulo;
  usuario.appendChild(spanUsuario);

  let empresa = document.createElement("p");
  empresa.className = "pContenedor";
  empresa.textContent = "Empresa: ";

  let spanEmpresa = document.createElement("span");
  spanEmpresa.className = "spanEmpresa";
  spanEmpresa.textContent = nombreEmpresa;
  empresa.appendChild(spanEmpresa);

  let descripcion = document.createElement("p");
  descripcion.className = "pContenedor";
  descripcion.textContent = desc;
  
  let btnMePaso = document.createElement("input");
  btnMePaso.type = "button";
  btnMePaso.className = "btnMePaso";
  btnMePaso.value = "¡A mí también me pasó!";

  let contador = document.createElement("label");
  contador.htmlFor = "btnMePaso";
  contador.textContent = "Contador: "+cantidad;
  contador.id = idUnicoReclamos;

  divReclamos.appendChild(usuario);
  divReclamos.appendChild(empresa);
  divReclamos.appendChild(descripcion);
  divReclamos.appendChild(btnMePaso);
  divReclamos.appendChild(contador);

  reclamoHtml.appendChild(divReclamos);

  let reclamosContainer = document.getElementById("idSeparar");
  let primerReclamo = reclamosContainer.firstChild;

  reclamosContainer.insertBefore(reclamoHtml, primerReclamo);
  btnMePaso.addEventListener("click", function() {
    miFuncion(idUnicoReclamos);   
  });
}

// INDICO QUE NO HAY RECLAMOS INGRESADOS EN PANTALLA DE RECLAMOS 
function msjNoHayReclamos(){        
  if(sistema.cantReclamos()== 0 || sistema.cantReclamos() == " " || sistema.cantReclamos() == null){
    let lista = document.getElementById("idNoHayReclamos");
    lista.innerHTML="";

    let nodo = document.createElement("h3");
    let nodoT = document.createTextNode("Aun no se ingresaron reclamos");
    nodo.appendChild(nodoT);
    lista.appendChild(nodo);
  }
  else{
    let lista = document.getElementById("idNoHayReclamos");
    lista.innerHTML="";

    let nodo = document.createElement("h3");
    let nodoT = document.createTextNode("Reclamos ingresados (los más recientes primero)");
    nodo.appendChild(nodoT);
    lista.appendChild(nodo); 
  }
}

// CARGAR LISTA TOTAL DE EMPRESAS 
function cargarListaTotalEmpresas(){
  let lista = document.getElementById("totalEmpresas");
  lista.innerHTML="";
  let dato = sistema.cantEmpresas();

  let nodo = document.createElement("p");
  let nodoT = document.createTextNode("Total de empresas registradas: "+ dato);
  nodo.appendChild(nodoT);
  lista.appendChild(nodo);   
}

// AGREGO EL PARRAFO QUE INDICA QUE TIPO DE FILTRO SE ESTA HACIENDO 
function parrafoFiltro(texto){
  let lista = document.getElementById("empiezanCon");
  let btnStar = document.getElementById("btnStar");
  lista.innerHTML="";

  if(texto === btnStar){
    let nodo = document.createElement("p");
    let nodoT = document.createTextNode("Todas las empresas");
    nodo.appendChild(nodoT);
    lista.appendChild(nodo);
  }
  else{
    let nodo = document.createElement("p");
    let nodoT = document.createTextNode("Empresas que empiezan con "+ texto);
    nodo.appendChild(nodoT);
    lista.appendChild(nodo);
  }
}

// CARGAR LISTA SIN RECLAMOS 
function cargarListaSinReclamos(){
  let lista = document.getElementById("idEmpresasSinReclamos");
  lista.innerHTML="";
  let datos = sistema.empresasSinReclamos();

  if(datos.length != 0){
    for (let elem of datos){
      let nodo = document.createElement("li");
      let nodoT = document.createTextNode(elem.nombre+"("+elem.direccion+")"+" Rubro: "+elem.rubro);
      nodo.appendChild(nodoT);
      lista.appendChild(nodo);
    }
  }
  else{
    let nodo = document.createElement("li");
    let nodoT = document.createTextNode("Actualmente no existen empresas sin reclamos");
    nodo.appendChild(nodoT);
    lista.appendChild(nodo);
  }  
}

// CARGO LISTA DE PROMEDIO  
function promedio(){
  let lista = document.getElementById("idCantidad");
  lista.innerHTML="";
  let dato = sistema.promedio();

  let nodo = document.createElement("p");
  let nodoT = document.createTextNode("El promedio de las cantidades considerando todos los reclamos de todas las empresas es: "+ dato);
  nodo.appendChild(nodoT);
  lista.appendChild(nodo);   
}
// CARGO RUBRO CON MAS RECLAMOS  
function rubroMasReclamos(){
  let lista = document.getElementById("idRubroMaxReclamos");
  lista.innerHTML="";
  let datos = sistema.rubrosMaxCantidad();

  if(datos.length != 0){
    for (let elem of datos){
      let nodo = document.createElement("li");
      let nodoT = document.createTextNode(elem.rubro+": Cantidad: "+elem.reclamos);
      nodo.appendChild(nodoT);
      lista.appendChild(nodo);
    }
  }
  else{
    let nodo = document.createElement("li");
    let nodoT = document.createTextNode("Actualmente no existen reclamos");
    nodo.appendChild(nodoT);
    lista.appendChild(nodo);
  }  
}

// SECCION 7: BOTONES 
// APAGAR BOTONES 
function apagarTodosLosBotones(){
  let btnStar = document.getElementById("btnStar");
  let botones = idTodosBotones();

  for (let i = 0; i < botones.length; i++) {
    let elemento = document.getElementById(botones[i]);
    elemento.classList.remove("green");
  }
  btnStar.classList.remove("green")
}

// ENCIENDO EL BOTON AL HACER CLICK EN EL MISMO 
function encenderBotones(idBoton) {
  let boton = document.getElementById(idBoton);
  let botones = idTodosBotones();

  for (let i = 0; i < botones.length; i++) {
    let elemento = document.getElementById(botones[i]);
    elemento.classList.remove("green");
  }
  let btnStar = document.getElementById("btnStar");
  btnStar.classList.remove("green");
  boton.classList.add("green");
}

// ENCIENDO BOTON STAR
function botonStar(){
  cargarTabla();
  let btnStar = document.getElementById("btnStar");
  btnStar.classList.add("green");

  let botones = idTodosBotones();
  for (let i = 0; i < botones.length; i++) {
    let elemento = document.getElementById(botones[i]);
    elemento.classList.remove("green");
  }
  parrafoFiltro(btnStar)
}

// COBTENER EL BOTON ENCENDIDO 
function obtenerBotonEncendido() {
  let elemento = null;
  let botones = idTodosBotones();

  for (let i = 0; i < botones.length; i++) {
    elemento = document.getElementById(botones[i]);
    if (elemento.classList.contains("green")) {
      return elemento;
    }   
  }
  elemento = document.getElementById("btnStar");
  return elemento;
}

// LE AGREGO EL ID A TODOS LOS BOTONES DE LAS LETRAS QUE CORRESPONDAN 
function idTodosBotones(){
  let res = [];
  let botones = sistema.letras();
  for(let i=0; i < botones.length; i++){
    let idBtn = "btn"+botones[i];
    res.push(idBtn);
  }
  return res;
}

// GENERAR BOTONES CON LAS INICIALES DE LAS EMPRESAS QUE SE CARGAN 
function cargarBotones() {
  let letrasBotones = sistema.letras();
  let div = document.getElementById("divButtonEstadistica");
  let btnStar = document.getElementById("btnStar");

  div.innerHTML = "";

  for (let i = 0; i < letrasBotones.length; i++) {
    let texto = letrasBotones[i];
    let idBoton = "btn" + letrasBotones[i];
    let nuevoBoton = document.createElement("button");

    nuevoBoton.id = idBoton;
    nuevoBoton.textContent = texto;
    div.appendChild(nuevoBoton);

    document.getElementById(idBoton).addEventListener("click", function () {
      filtroSegunBoton(texto, idBoton); 
      parrafoFiltro(texto);
      encenderBotones(idBoton);
    });
  }
  div.appendChild(btnStar);
}

// SECCION 8: FILTRADOS 
// FUNCION "filtroSegunBoton" CARGA LA TABLA SEGUN EL BOTON (FILTRO) SELECCIONADO
function filtroSegunBoton(texto, idBoton) {

  let botonCreciente = document.getElementById("idCreciente");
  let botonDecreciente = document.getElementById("idDecreciente");
  if (botonCreciente.checked){
    let datos = sistema.ordenCreciente(texto);
    let tabla = document.getElementById("idTablaEmpresa");
  
    let tbody = tabla.getElementsByTagName("tbody")[0];
    tbody.innerHTML = "";

    for (let elem of datos) {
      let fila = tbody.insertRow();
      let celda1 = fila.insertCell();
      celda1.innerHTML = elem.nombre;
      let celda2 = fila.insertCell();
      celda2.innerHTML = elem.direccion;
      let celda3 = fila.insertCell();
      celda3.innerHTML = elem.rubro;
      let celda4 = fila.insertCell();
      celda4.innerHTML = elem.reclamos;
    }
  }
  else if(botonDecreciente.checked){
    let datos = sistema.ordenDecreciente(texto);
    let tabla = document.getElementById("idTablaEmpresa");
    let tbody = tabla.getElementsByTagName("tbody")[0];
    tbody.innerHTML = "";

    for (let elem of datos) {
      let fila = tbody.insertRow();
      let celda1 = fila.insertCell();
      celda1.innerHTML = elem.nombre;
      let celda2 = fila.insertCell();
      celda2.innerHTML = elem.direccion;
      let celda3 = fila.insertCell();
      celda3.innerHTML = elem.rubro;
      let celda4 = fila.insertCell();
      celda4.innerHTML = elem.reclamos;
    }
  }
}

// TABLA ORDENA DE FORMA CRECIENTE 
function tablaCreciente() {
  let botonEncendido = obtenerBotonEncendido();
  let textoBotonEncendido = botonEncendido.textContent;
  if (textoBotonEncendido == 0 || textoBotonEncendido == "" || textoBotonEncendido == null){
    let tabla = document.getElementById("idTablaEmpresa");
    let datos = sistema.ordenCrecienteTodas();
    let tbody = tabla.getElementsByTagName("tbody")[0];

    tbody.innerHTML = "";

    for (let elem of datos) {
      let fila = tbody.insertRow();
      let celda1 = fila.insertCell();
      celda1.innerHTML = elem.nombre;
      let celda2 = fila.insertCell();
      celda2.innerHTML = elem.direccion;
      let celda3 = fila.insertCell();
      celda3.innerHTML = elem.rubro;
      let celda4 = fila.insertCell();
      celda4.innerHTML = elem.reclamos;
    }
  }
  else {
    let tabla = document.getElementById("idTablaEmpresa");
    let datos = sistema.ordenCreciente(textoBotonEncendido);
    let tbody = tabla.getElementsByTagName("tbody")[0];
    tbody.innerHTML = "";

    for (let elem of datos) {
      let fila = tbody.insertRow();
      let celda1 = fila.insertCell();
      celda1.innerHTML = elem.nombre;
      let celda2 = fila.insertCell();
      celda2.innerHTML = elem.direccion;
      let celda3 = fila.insertCell();
      celda3.innerHTML = elem.rubro;
      let celda4 = fila.insertCell();
      celda4.innerHTML = elem.reclamos;
    }
  }
}

// TABLA ORDENA DE FORMA DECRECIENTE 
function tablaDecreciente() {
  let botonEncendido = obtenerBotonEncendido();
  let textoBotonEncendido = botonEncendido.textContent;
  if (textoBotonEncendido == 0 || textoBotonEncendido == "" || textoBotonEncendido == null) {
    let tabla = document.getElementById("idTablaEmpresa");
    let datos = sistema.ordenDecrecienteTodas();
    let tbody = tabla.getElementsByTagName("tbody")[0];

    tbody.innerHTML = "";

    for (let elem of datos) {
      let fila = tbody.insertRow();
      let celda1 = fila.insertCell();
      celda1.innerHTML = elem.nombre;
      let celda2 = fila.insertCell();
      celda2.innerHTML = elem.direccion;
      let celda3 = fila.insertCell();
      celda3.innerHTML = elem.rubro;
      let celda4 = fila.insertCell();
      celda4.innerHTML = elem.reclamos;
    }
  }
  else{
    let tabla = document.getElementById("idTablaEmpresa");
    let datos = sistema.ordenDecreciente(textoBotonEncendido);
    let tbody = tabla.getElementsByTagName("tbody")[0];
    tbody.innerHTML = "";

    for (let elem of datos) {
      let fila = tbody.insertRow();
      let celda1 = fila.insertCell();
      celda1.innerHTML = elem.nombre;
      let celda2 = fila.insertCell();
      celda2.innerHTML = elem.direccion;
      let celda3 = fila.insertCell();
      celda3.innerHTML = elem.rubro;
      let celda4 = fila.insertCell();
      celda4.innerHTML = elem.reclamos;
    }
  }
}

// SECCION 9: BUSQUEDA 
//  FUNCION QUE ANALIZA SI EL BUSCADOR ESTA VACIO DEVUELVE TODOS LOS RECLAMOS 
function pienso(){
  let aux = document.getElementById("idText").value
  if(aux === "" || aux === " " || aux === null){
    filtradoTodosReclamos();
  }
  else{
    filtrado();
  }
  mostrarReclamosIngresados();
}

// FILTRADO 
function filtrado(){
  let elemento = document.getElementById("idText").value;
  let filtro = sistema.metodoFiltrado(elemento);
  let div = document.getElementById("idSeparar");
  div.innerHTML = "";

  for (let i = 0; i < filtro.length; i++) {
    let nombre = filtro[i].nombre;
    let nombreEmpresa = filtro[i].empresa.nombre;
    let titulo = filtro[i].titulo;
    let desc = filtro[i].desc;
    let idUnicoReclamos = filtro[i].idUnicoReclamos;
    let cantidad = filtro[i].cantidad;

    filtroContenedorReclamo(nombre, nombreEmpresa, titulo, desc, idUnicoReclamos, cantidad);
  }
}

// FILTRO TODOS LOS RECLAMOS 
function filtradoTodosReclamos(){
  let elemento = document.getElementById("idText").value;
  let filtro = sistema.filtroTodosReclamos(elemento);
  let div = document.getElementById("idSeparar");
  div.innerHTML = "";

  for (let i = 0; i < filtro.length; i++) {
    let nombre = filtro[i].nombre;
    let nombreEmpresa = filtro[i].empresa.nombre;
    let titulo = filtro[i].titulo;
    let desc = filtro[i].desc;
    let idUnicoReclamos = filtro[i].idUnicoReclamos;
    let cantidad = filtro[i].cantidad;

    filtroContenedorReclamo(nombre, nombreEmpresa, titulo, desc, idUnicoReclamos, cantidad);
  }
}

// AGREGO RESULTADOS DE LOS FILTROS A LA PANTALLA 
function filtroContenedorReclamo(nombre, nombreEmpresa, titulo, desc, idUnicoReclamos, cantidad) {

  let reclamoHtml = document.createElement("article");
  reclamoHtml.className = "contenedorReclamos";
  let nroRec = idUnicoReclamos +1;
  
  let nodo = document.createElement("h4");
  let nodoT = document.createTextNode("Reclamo No. "+nroRec);
  nodo.appendChild(nodoT);
  reclamoHtml.appendChild(nodo);

  let divReclamos = document.createElement("div");
  divReclamos.className = "divReclamos";

  let usuario = document.createElement("p");
  usuario.className = "pContenedor";
  usuario.textContent = `${nombre}: `;

  let spanUsuario = document.createElement("span");
  spanUsuario.className = "spanUser";
  spanUsuario.textContent = titulo;
  usuario.appendChild(spanUsuario);

  let empresa = document.createElement("p");
  empresa.className = "pContenedor";

  empresa.textContent = "Empresa: ";

  let spanEmpresa = document.createElement("span");
  spanEmpresa.className = "spanEmpresa";
  spanEmpresa.textContent = nombreEmpresa;
  empresa.appendChild(spanEmpresa);
  
  let descripcion = document.createElement("p");
  descripcion.className = "pContenedor";
  descripcion.textContent = desc;

  let btnMePaso = document.createElement("input");
  btnMePaso.type = "button";
  btnMePaso.className = "btnMePaso";
  btnMePaso.value = "¡A mí también me pasó!";

  let contador = document.createElement("label");
  contador.htmlFor = "btnMePaso";
  contador.textContent = "Contador: "+cantidad;
  contador.id = idUnicoReclamos;

  divReclamos.appendChild(usuario);
  divReclamos.appendChild(empresa);
  divReclamos.appendChild(descripcion);
  divReclamos.appendChild(btnMePaso);
  divReclamos.appendChild(contador);

  reclamoHtml.appendChild(divReclamos);

  let reclamosContainer = document.getElementById("idSeparar");
  let primerReclamo = reclamosContainer.firstChild;
  reclamosContainer.insertBefore(reclamoHtml, primerReclamo);

  btnMePaso.addEventListener("click", function() {
    miFuncion(idUnicoReclamos);

  });
}

// SECCION 10: ADICIONALES 
// AUMENTA EL CONTADOR A CADA CLICK Y AUMENTA LA CATIDAD DE RECLAMOS 
function miFuncion(idUnicoReclamos){
  let contadorLabel = document.getElementById(idUnicoReclamos);
  sistema.modificarReclamo(idUnicoReclamos);
  let empresa = sistema.accederEmpresaPorRecId(idUnicoReclamos);
  sistema.modificarEmpresa(empresa)

  let contador = parseInt(contadorLabel.textContent.split(":")[1]);
  contador++;
  contadorLabel.textContent = "Contador: " + contador;    
  actualizar();
}

// PONGO INICIALES CON MAYUSCULA 
function inicialesMayusculas(string) {
  string = string.toLowerCase();
  let words = string.split(" ");

  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    let firstChar = word.charAt(0).toUpperCase();
    let restChars = word.slice(1).toLowerCase();
    words[i] = firstChar + restChars;
  }
  let result = words.join(" ");
  return result;
}

// SOLO PRIMER LETRA CON MAYUSCULA 
function primerMayuscula(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

