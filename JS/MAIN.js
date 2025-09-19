$('#btn').click(function(){
    var city = $('.inputCity').val();
    const apiKey = 'eabab65e54b94dd09c0223613251109';
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&lang=es`;
    
    $.getJSON(url, function(data){
        console.log(data);

        // Detectar condición
        let condition = data.current.condition.text.toLowerCase();
        let iconClass = "wi wi-day-sunny"; // Por defecto

        if (condition.includes("nube")) iconClass = "wi wi-cloudy";
        if (condition.includes("lluvia")) iconClass = "wi wi-rain";
        if (condition.includes("tormenta")) iconClass = "wi wi-thunderstorm";
        if (condition.includes("nieve")) iconClass = "wi wi-snow";
        if (condition.includes("niebla") || condition.includes("neblina")) iconClass = "wi wi-fog";
        if (condition.includes("sol")) iconClass = "wi wi-day-sunny";
        if (condition.includes("cielo despejado")) iconClass = "wi wi-day-sunny";

        var htmlClims = `
            <i class="${iconClass} clima-icon"></i>
            <p>Ciudad: ${data.location.name}</p>
            <p>Temperatura: ${data.current.temp_c}°C</p>
            <p>Condición: ${data.current.condition.text}</p>
        `;

        $("#container").html(htmlClims);
    });
})
$('#btn').click(function(){
    var city = $('.inputCity').val();
    const apiKey = 'eabab65e54b94dd09c0223613251109';
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&lang=es`;
    
    $.getJSON(url, function(data){
        console.log(data);

        // Detectar condición
        let condition = data.current.condition.text.toLowerCase();
        let iconClass = "wi wi-day-sunny"; 
        let colorClass = "sol";

        if (condition.includes("nube")) {
            iconClass = "wi wi-cloudy";
            colorClass = "nublado";
        }
        if (condition.includes("lluvia")) {
            iconClass = "wi wi-rain";
            colorClass = "lluvia";
        }
        if (condition.includes("tormenta")) {
            iconClass = "wi wi-thunderstorm";
            colorClass = "tormenta";
        }
        if (condition.includes("nieve")) {
            iconClass = "wi wi-snow";
            colorClass = "nieve";
        }
        if (condition.includes("niebla") || condition.includes("neblina")) {
            iconClass = "wi wi-fog";
            colorClass = "niebla";
        }
        if (condition.includes("cielo despejado") || condition.includes("soleado")) {
            iconClass = "wi wi-day-sunny";
            colorClass = "sol";
        }

        var htmlClims = `
            <i class="${iconClass} clima-icon ${colorClass}"></i>
            <p>Ciudad: ${data.location.name}</p>
            <p>Temperatura: ${data.current.temp_c}°C</p>
            <p>Condición: ${data.current.condition.text}</p>
        `;

        $("#container").html(htmlClims);
    });
})
$('#btn').click(function(){
    var city = $('.inputCity').val();
    const apiKey = 'eabab65e54b94dd09c0223613251109';
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&lang=es`;
    
    $.getJSON(url, function(data){
        console.log(data);

        // Detectar condición
        let condition = data.current.condition.text.toLowerCase();
        let iconClass = "wi wi-day-sunny"; 
        let colorClass = "sol";
        let bgClass = "bg-sol";

        if (condition.includes("nube")) {
            iconClass = "wi wi-cloudy";
            colorClass = "nublado";
            bgClass = "bg-nublado";
        }
        if (condition.includes("lluvia")) {
            iconClass = "wi wi-rain";
            colorClass = "lluvia";
            bgClass = "bg-lluvia";
        }
        if (condition.includes("tormenta")) {
            iconClass = "wi wi-thunderstorm";
            colorClass = "tormenta";
            bgClass = "bg-tormenta";
        }
        if (condition.includes("nieve")) {
            iconClass = "wi wi-snow";
            colorClass = "nieve";
            bgClass = "bg-nieve";
        }
        if (condition.includes("niebla") || condition.includes("neblina")) {
            iconClass = "wi wi-fog";
            colorClass = "niebla";
            bgClass = "bg-niebla";
        }
        if (condition.includes("cielo despejado") || condition.includes("soleado")) {
            iconClass = "wi wi-day-sunny";
            colorClass = "sol";
            bgClass = "bg-sol";
        }

        // Cambiar fondo del body dinámicamente
        $("body").removeClass().addClass(bgClass);

        var htmlClims = `
            <i class="${iconClass} clima-icon ${colorClass}"></i>
            <p>Ciudad: ${data.location.name}</p>
            <p>Temperatura: ${data.current.temp_c}°C</p>
            <p>Condición: ${data.current.condition.text}</p>
        `;

        $("#container").html(htmlClims);
    });
})

