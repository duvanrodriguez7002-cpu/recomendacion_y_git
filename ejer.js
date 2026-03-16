document.getElementById("formSistema").addEventListener("submit", function(e){

    e.preventDefault();
    
    let nombre = document.getElementById("nombre").value;
    let producto = document.getElementById("producto").value;
    
    let resultado = document.getElementById("resultado");
    
    resultado.innerHTML = "";
    
    document.getElementById("saludo").textContent =
    "Hola " + nombre + ", estas son tus recomendaciones:";
    
    
    // SI COMPRA VIDEOJUEGOS
    if(producto == "consola"){
    
    resultado.innerHTML += tarjeta(
    "Celular Gamer",
    "https://tse2.mm.bing.net/th/id/OIP.LlrAmHFocdRQxf1hkf7xVQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    "Celular de alto rendimiento ideal para juegos",
    "similares_gamer"
    );
    
    resultado.innerHTML += tarjeta(
    "Control Gamer",
    "https://th.bing.com/th/id/R.ac9abb24c546ce96d684fe9da21eaf3c?rik=KvBY83efcJk41g&pid=ImgRaw&r=0",
    "Control adicional para jugar con amigos",
    "similares_gamer"
    );
    
    resultado.innerHTML += tarjeta(
    "Audífonos Gamer",
    "https://tse3.mm.bing.net/th/id/OIP.OdtcY5BHpW88KvLGzIDTewHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    "Audio envolvente para videojuegos",
    "similares_gamer"
    );
    
    }
    
    
    // SI COMPRA CELULAR
    if(producto == "celular"){
    
    resultado.innerHTML += tarjeta(
    "Audífonos Bluetooth",
    "https://www.steren.com.mx/media/catalog/product/cache/295a12aacdcb0329a521cbf9876b29e7/image/22545a64c/audifonos-bluetooth-touch-true-wireless-con-active-noise-cancelling-y-enviromental-noise-cancelling.jpg",
    "Perfectos para escuchar música",
    "similares_celular"
    );
    
    resultado.innerHTML += tarjeta(
    "Protector de pantalla",
    "https://tse2.mm.bing.net/th/id/OIP.dtcGyJ3i4iVd6smoWjlCIQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    "Protege tu pantalla de golpes",
    "similares_celular"
    );
    
    resultado.innerHTML += tarjeta(
    "Cargador rápido",
    "https://m.media-amazon.com/images/I/61C1IXeSWKL._AC_.jpg",
    "Carga tu celular más rápido",
    "similares_celular"
    );
    
    }
    
    
    // SI COMPRA PORTATIL
    if(producto == "portatil"){
    
    resultado.innerHTML += tarjeta(
    "Mouse inalámbrico",
    "https://tse3.mm.bing.net/th/id/OIP.Ds9Gb1c5qtUEL2wF3cVJvQHaHb?rs=1&pid=ImgDetMain&o=7&rm=3",
    "Mayor comodidad al trabajar",
    "similares_pc"
    );
    
    resultado.innerHTML += tarjeta(
    "Base refrigerante",
    "https://th.bing.com/th/id/R.bd27cb594a4e09774a46cd18f22c9f5e?rik=ESt3pF1ubtzmqA&pid=ImgRaw&r=0",
    "Evita el sobrecalentamiento",
    "similares_pc"
    );
    
    }
    
    
    // PRODUCTOS POPULARES (si no elige nada)
    
    if(producto == ""){
    
    resultado.innerHTML += tarjeta(
    "Smartwatch",
    "https://tse2.mm.bing.net/th/id/OIP.NvX7RoO2WCAw6QcsvZ5gpAHaEJ?rs=1&pid=ImgDetMain&o=7&rm=3",
    "Uno de los productos más populares",
    "populares"
    );
    
    resultado.innerHTML += tarjeta(
    "Audífonos Bluetooth",
    "https://neodigitalperu.com/cdn/shop/files/ImagenaudifonB391.jpg?v=1701545758",
    "Producto muy comprado",
    "populares"
    );
    
    }
    
    });
    
    
    // FUNCION PARA CREAR TARJETAS
    
    function tarjeta(nombre, imagen, descripcion, categoria){
    
    return `
    <div class="tarjeta" onclick="verSimilares('${categoria}')">
    
    <img src="${imagen}">
    
    <h3>${nombre}</h3>
    
    <p>${descripcion}</p>
    
    <p style="color:#0077ff; font-weight:bold;">Ver productos similares</p>
    
    </div>
    `;
    
    }
    
    
    
    // FUNCION PARA VER PRODUCTOS SIMILARES
    
    function verSimilares(categoria){
    
    let resultado = document.getElementById("resultado");
    
    resultado.innerHTML = "<h2>Productos similares</h2>";
    
    if(categoria == "similares_gamer"){
    
    resultado.innerHTML += tarjeta(
    "Teclado Gamer",
    "https://tse4.mm.bing.net/th/id/OIP.wmhKeWcKx2twJAAhg7HdDgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    "Teclado con luces RGB",
    "similares_gamer"
    );
    
    resultado.innerHTML += tarjeta(
    "Silla Gamer",
    "https://i5.walmartimages.com.mx/mg/gm/3pp/asr/84206350-4731-4bdd-9859-a62add0af7da.853b35b2278a7bd6a2c5491be3d03755.png?odnHeight=2000&odnWidth=2000&odnBg=ffffff",
    "Comodidad para largas sesiones",
    "similares_gamer"
    );
    
    }
    
    
    if(categoria == "similares_celular"){
    
    resultado.innerHTML += tarjeta(
    "Power Bank",
    "https://m.media-amazon.com/images/I/71M9CcKqPeL.jpg",
    "Batería portátil",
    "similares_celular"
    );
    
    resultado.innerHTML += tarjeta(
    "Funda para celular",
    "https://tse3.mm.bing.net/th/id/OIP.0P8ShO6vH22QedJJ6y0tpwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    "Protección para tu celular",
    "similares_celular"
    );
    
    }
    
    
    if(categoria == "similares_pc"){
    
    resultado.innerHTML += tarjeta(
    "Teclado inalámbrico",
    "https://tse3.mm.bing.net/th/id/OIP.BHgM9TRwDjhoPZ8sEPO_BAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    "Más comodidad al trabajar",
    "similares_pc"
    );
    
    resultado.innerHTML += tarjeta(
    "Monitor externo",
    "https://tse1.mm.bing.net/th/id/OIP.U7JLNiWLNNiyc_EZsHlK8gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    "Mayor espacio de trabajo",
    "similares_pc"
    );
    
    }
    
    }