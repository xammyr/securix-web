const form = document.querySelector('.contact-form');

const alertBox = document.getElementById('alertMessage');

form.addEventListener('submit', function(e){

    e.preventDefault();

    const nombre = form.querySelector('input[type="text"]');
    const email = form.querySelector('input[type="email"]');
    const mensaje = form.querySelector('textarea');

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    // RESET BORDES

    document.querySelectorAll('input, textarea').forEach(input => {

        input.style.border = '1px solid #ddd';
    });

    // VALIDACIONES

    if(nombre.value.trim() === ''){

        nombre.style.border = '2px solid red';
        return;
    }

    if(!email.value.match(emailPattern)){

        email.style.border = '2px solid red';
        return;
    }

    if(mensaje.value.trim() === ''){

        mensaje.style.border = '2px solid red';
        return;
    }

    // BOTÓN

    const button = form.querySelector('button');

    button.innerHTML = 'Enviando...';

    button.disabled = true;

    // SIMULACIÓN ENVÍO

    setTimeout(() => {

        // MOSTRAR ALERTA

        alertBox.classList.add('show-alert');

        // LIMPIAR FORM

        form.reset();

        // RESTAURAR BOTÓN

        button.innerHTML = 'Enviar Mensaje';

        button.disabled = false;

        // OCULTAR ALERTA

        setTimeout(() => {

            alertBox.classList.remove('show-alert');

        }, 3000);

    }, 1500);

});