function ValidarUsuario() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (name === "joao" || email === "joao@vds.com" || password === "PONCHO67") {
        alert("Usuario valido correctamente.");
        return true;
    } else {
        alert("Por favor complete todos los campos correctamente.");
        return false;
    }

    if (name === "poncho" || email === "poncho@vds.com" || password === "PONCHO69") {
        alert("Usuario valido correctamente.");
        return true;
    } else {
        alert("Por favor complete todos los campos correctamente.");
        return false;
    }

    if (name === "mery" || email === "mery@vds.com" || password === "remi67uwu") {
        alert("Usuario valido correctamente.");
        return true;
    } else {
        alert("Por favor complete todos los campos correctamente.");
        return false;
    }        
}