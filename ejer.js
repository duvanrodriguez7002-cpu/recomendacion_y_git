document.getElementById("formSistema").addEventListener("submit", function(e){

    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let genero = document.getElementById("genero").value;
    let producto = document.getElementById("producto").value;

    let recomendacion = "";

    // Recomendaciones por género
    if(genero == "accion"){
        recomendacion = "las películas Misión Imposible o Rápidos y Furiosos";
    }

    else if(genero == "comedia"){
        recomendacion = "las películas Son como niños o ¿Qué pasó ayer?";
    }

    else if(genero == "drama"){
        recomendacion = "las películas En busca de la felicidad o Forrest Gump";
    }

    else if(genero == "ciencia_ficcion"){
        recomendacion = "las películas Interestelar o Matrix";
    }

    else if(genero == "terror"){
        recomendacion = "las películas El conjuro o La monja";
    }

    // Recomendaciones por producto comprado
    else if(producto == "celular"){
        recomendacion = "unos audífonos o un protector de pantalla";
    }

    else if(producto == "portatil"){
        recomendacion = "un mouse o una base refrigerante";
    }

    else if(producto == "televisor"){
        recomendacion = "una barra de sonido o un soporte de pared";
    }

    else if(producto == "libro"){
        recomendacion = "una lámpara de lectura o un separador de páginas";
    }

    else if(producto == "consola"){
        recomendacion = "un control adicional o unos audífonos gamer";
    }

    // Nueva regla: si el usuario no tiene historial
    else{
        recomendacion = "los contenidos más populares del momento";
    }

    document.getElementById("resultado").textContent =
    "Hola " + nombre + ", te recomendamos: " + recomendacion;

});