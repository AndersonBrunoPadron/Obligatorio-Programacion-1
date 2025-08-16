

// Define una clase llamada "Empresa"
class Empresa {
  constructor(nombre, direccion, rubro, reclamos) {
    this.nombre = nombre;
    this.direccion = direccion;
    this.rubro = rubro;
    this.reclamos = reclamos;
  }
  toString(){
    return this.nombre+" "+this.direccion+" "+this.rubro;
  }
}

class Reclamo {
  constructor(nombre, empresa, titulo, desc, idUnicoReclamos, cantidad){
    this.nombre = nombre;
    this.empresa = empresa;
    this.titulo = titulo;
    this.desc = desc;
    this.idUnicoReclamos = idUnicoReclamos;
    this.cantidad = cantidad;
  }
}

class Sistema {
  constructor(){
    this.listaEmpresas = [];
    this.listaReclamos = [];
  }
  agregarEmpresa(empresa){
    this.listaEmpresas.push(empresa);
  }
  todasLasEmpresas(){
    return this.listaEmpresas;
  }
  agregarReclamo(reclamo){
    this.listaReclamos.push(reclamo);
  }
  todosLosReclamos(){
    return this.listaReclamos;
  }
  cantEmpresas(){
    return this.listaEmpresas.length;
  }
  cantReclamos(){
    return this.listaReclamos.length;
  }
  
  //FILTRADO DESDE EL BOTON BUSCADOR, FILTRA POR NOMBRE DEL QUE HIZO EL RECLAMO 
  // Y POR NOMBRE DE LA EMPRESA
  metodoFiltrado(busqueda) {
    let res = [];
    let datos = this.todosLosReclamos();
    busqueda = busqueda.toLowerCase(); 
  
    for (let elem of datos) {
      let nombre = elem.nombre.toLowerCase(); 
      let nombreEmpresa = elem.empresa.nombre.toLowerCase(); 
  
      if (nombre === busqueda || nombreEmpresa === busqueda) {
        res.push(elem);
      }
    }
    return res;
  }

  // TODOS LOS RECLAMOS DESDE EL BOTON BUSCADOR
  filtroTodosReclamos(busqueda){
    if(busqueda === ""  || busqueda === " " || busqueda === null){
      return this.todosLosReclamos(); 
    }
  }

  // CANTIDAD DE RECLAMOS POR EMPRESA 
  cantRecPorEmp(empresa){
    let res = 0;
    let datos = this.todosLosReclamos();
    for(let elem of datos){
      if( empresa == elem.nombre){
        res++
      }
    }
    return res; 
  }

  //ACCEDER A LA EMPRESA POR EL ID DEL RECLAMO 
  accederEmpresaPorRecId(id){
    let res = [];
    let datos = this.todosLosReclamos();
    for(let elem of datos){
      if( id == elem.idUnicoReclamos){
        res = elem.empresa.nombre
      }
    }
    return res; 
  }

  //CON EL NOMBRE DE LA EMPRESA, DEVUELVE TRUE SI ESTA LA EMPRESA, FALSE SI NO ESTA
  estaEmpresa(emp) {
    let esta = false;
    for (let i = 0; i < this.listaEmpresas.length && !esta; i++) {
      if (this.listaEmpresas[i].nombre === emp) {
        esta = true;
      }
    }
    return esta;
  }

  // LLAMA EL OBJETO EMPRESA OBTENIENDO EL NOMBRE
  llamarObjEmp(emp){
    let res;
    for (let i = 0; i < this.listaEmpresas.length; i++){
      if (this.listaEmpresas[i].nombre == emp){
            res = this.listaEmpresas[i];
      }
    }
    return res;
  }

  //LLAMA EL OBJETO RECLAMO OBTENIENDO EL ID
  llamarObjRec(id){
    let res;
    for (let i = 0; i < this.listaReclamos.length; i++){
      if (this.listaReclamos[i].idUnicoReclamos == id){
        res = this.listaReclamos[i];
      }
    }
    return res;
  }

  //MODIFICA LA EMPRESA, OBTIENE EL NOMBRE ACCEDE A LA EMPRESA Y MODIFICA LA CANTIDAD EN +1
  modificarEmpresa(emp){
    let res;
    let empresa = this.llamarObjEmp(emp);
    let cant = empresa.reclamos;
    if(empresa){
      empresa.reclamos = cant + 1;
       res = empresa
    }
    return res;
  }

  // MODIFICA EL RECLAMO, OBTIENE EL ID ACCEDE AL RECLAMO Y MODIFICA LA CANTIDAD EN +1 
  modificarReclamo(idUnicoReclamos){
    let res;
    let reclamo = this.llamarObjRec(idUnicoReclamos);
    let cant = reclamo.cantidad;
    if(reclamo){
      reclamo.cantidad = cant + 1;
      res = reclamo.cantidad;
    }
    return res;
  }

  // DEVUELVE LAS EMPRSAS SIN RECLAMOS 
  empresasSinReclamos(){
    let lista = [];
    for(let i = 0; i < this.listaEmpresas.length; i++){
      if(this.listaEmpresas[i].reclamos == 0){
        lista.push(this.listaEmpresas[i])
      }
    }
    return lista;
  }

  // DEVUELVE LA CANTIDAD DE RECLAMOS 
  cantidadRec(){
    let cont = 0;
    for(let i = 0; i < this.listaEmpresas.length; i++){
      cont += this.listaEmpresas[i].reclamos;
    }
    return cont;
  }

  // DEVUELVE LAS LETRAS INICIALES Y EN MAYUSCULA DE LAS EMPRESAS SIN REPETIRLAS Y 
  // ORDENADAS ALFABETICAMENTE
  letras() {
    let res = [];
    for (let i = 0; i < this.listaEmpresas.length; i++) {
      let primerCaracter = this.listaEmpresas[i].nombre.charAt(0).toUpperCase();
      for(let j=i; j< this.listaEmpresas.length; j++){
        primerCaracter != this.listaEmpresas[j].nombre.charAt(0).toUpperCase();
        if(!res.includes(primerCaracter)){
          res.push(primerCaracter);
          res.sort((a, b) => a.localeCompare(b));
        }   
      }
    }
    return res;
  }

  //DEVUELVE TODAS LAS EMPRESAS QUE EMPIEZAN CON LA LETRA
  listaLetrasEmpresas(letra){
    let res = [];
    for (let i = 0; i < this.listaEmpresas.length; i++) {
      let primerCaracter = this.listaEmpresas[i].nombre.charAt(0);
      if (primerCaracter.toUpperCase() === letra) {
        res.push(this.listaEmpresas[i]);
      }
    }
    return res;
  }

  // BUSCA EMMPRESAS POR LETRA
  filtrarEmpresasPorLetra(letra){
    let res = [];
    for (let i = 0; i < this.listaEmpresas.length; i++) {
      let primerCaracter = this.listaEmpresas[i].nombre.charAt(0);
      if (primerCaracter.toUpperCase() === letra) {
        res.push(this.listaEmpresas[i]);
      }
    }
    return res;
  }

  // PROMEDIO
  promedio(){
    let suma = 0;
    for(let elem of this.listaEmpresas){
      suma = suma + parseInt(elem.reclamos);
    }
    return parseInt(suma / (this.listaEmpresas.length));
  }

  //ORDEN CRECIENTE Y DECRECIENTE 
  ordenDecrecienteTodas(){
    let res =  this.todasLasEmpresas().sort((a, b) => b.nombre.localeCompare(a.nombre));
    return res;
  }

  ordenCrecienteTodas() {
    let res = this.todasLasEmpresas().sort((a, b) => a.nombre.localeCompare(b.nombre));
    return res;
  }

  ordenCreciente(letra) {
    let res = this.filtrarEmpresasPorLetra(letra);
    res.sort((a, b) => a.nombre.localeCompare(b.nombre));
    return res;
  }

  ordenDecreciente(letra) {
    let res = this.filtrarEmpresasPorLetra(letra);
    res.sort((a, b) => b.nombre.localeCompare(a.nombre));
    return res;
  }
  
  //RUBROS CON MAS RECLAMOS
  rubrosMaxCantidad() {
    let rubroReclamos = {};
    let maxRubros = [];
    let maxCantidad = 0;
    for (let reclamo of this.listaReclamos) {
      let rubro = reclamo.empresa.rubro;
      let cantidad = reclamo.empresa.reclamos;
  
      if (rubroReclamos[rubro]) {
        rubroReclamos[rubro] += cantidad;
      }
      else{
        rubroReclamos[rubro] = cantidad
      }
    } 
    for (let rubro in rubroReclamos) {
      if (rubroReclamos[rubro] > maxCantidad) {
        maxCantidad = rubroReclamos[rubro];
      }
    }
    for (let rubro in rubroReclamos) {
      if (rubroReclamos[rubro] === maxCantidad) {
        maxRubros.push({ rubro: rubro, reclamos: maxCantidad});
      }
    }
    return maxRubros;
  }
}