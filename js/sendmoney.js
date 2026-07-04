$(document).ready(function () {
    //AGENDA ESTÁTICA PARA SIMULACIÓN
    let contactosIn = [
        { nombre: "John Doe", alias: "john.doe", cbu: "1234567890123456", banco: "ABC Bank" },
        { nombre: "Jane Smith", alias: "jane.smith", cbu: "6543210987654321", banco: "XYZ Bank" }
    ];

    if (!localStorage.getItem('walletContacts')) {
        localStorage.setItem('walletContacts', JSON.stringify(contactosIn))
    }

    let contactos = JSON.parse(localStorage.getItem('walletContacts'));

    function renderContactos(lista) {
        const $contenedor = $('#agendaContacts');
        $contenedor.empty();

        if (lista.length === 0) {
            $contenedor.append('<div class="text-muted text-center p-3 small border rounded bg-light">No se encontraron contactos en la agenda.</div>');
            return;
        }

        lista.forEach((c, idx) => {
            const itemHtml = `
                <label class="list-group-item list-group-item-action d-flex align-items-center raw-contact" style="cursor: pointer;">
                    <input class="form-check-input me-3 radio-contact" type="radio" name="contactSelect" value="${c.nombre}">
                    <div>
                        <strong class="contact-name-text d-block text-dark">${c.nombre}</strong>
                        <small class="text-muted d-block text-truncate">Alias: ${c.alias} | ${c.banco}</small>
                    </div>
                </label>
            `;
            $contenedor.append(itemHtml);
        });
    }

    renderContactos(contactos);

    //1. MOSTRAR Y OCULTAR FORMULARIO CONTACTO NUEVO
    $('#btnToggleContactForm').click(function () {
        $('#addContactFormContainer').slideDown(400);
        $(this).fadeOut(200);
    })

    $('#btnCancelContact').click(() => {
        $('#addContactFormContainer').slideUp(400);
        $('#newContactForm')[0].reset();
        $('#contactValidationAlert').empty();
        $('#btnToggleContactForm').fadeIn(200);
    });

    //2. SE VALIDA EL FORMULARIO
    $('#newContactForm').submit(function (e) {
        e.preventDefault();

        const name = $('#modalName').val().trim();
        const cbu = $('#modalCbu').val().trim();
        const alias = $('#modalAlias').val().trim();
        const bank = $('#modalBank').val().trim();
        const $vAlert = $('#contactValidationAlert');

        if (!name || !cbu || !alias || !bank) {
            $vAlert.html('<span class="text-danger small fw-bold">Todos los campos son obligatorios.</span>')
                .show().delay(1200).fadeOut(400);
            return;
        }
        if (isNaN(cbu) || cbu.length < 10 || cbu.length > 22) {
            $vAlert.html('<span class="text-danger small fw-bold">El CBU debe contener solo números (entre 10 y 22 dígitos).</span>')
                .show().delay(3000).fadeOut(400);
            return;
        }

        contactos.push({ nombre: name, alias: alias, cbu: cbu, banco: bank });
        localStorage.setItem('walletContacts', JSON.stringify(contactos));

        renderContactos(contactos);

        $vAlert.html('<span class="text-success">¡Contacto guardado!</span>').show();

        setTimeout(() => {
            $('#addContactFormContainer').slideUp(400);
            $('#newContactForm')[0].reset();
            $vAlert.empty();
            $('#btnToggleContactForm').fadeIn(200);
        }, 1200);
    });

    //3. BUSQUEDA POR NOMBRE O ALIAS (AGENDA)
    $('#searchContact').on('input', function () {
        const term = $(this).val().toLowerCase().trim();

        const filtrados = contactos.filter(c =>
            c.nombre.toLowerCase().includes(term) ||
            c.alias.toLowerCase().includes(term) ||
            c.cbu.toLowerCase().includes(term)
        );

        renderContactos(filtrados);
    });

    $('#searchForm').submit(function (e) {
        e.preventDefault();
    })

    //4. OCULTAR/MOSTRAR BOTÓN ENVIAR
    $(document).on('change', '.radio-contact', function () {
        $('.raw-contact').removeClass('contact-selected');

        if ($(this).is(':checked')) {
            $(this).closest('.raw-contact').addClass('contact-selected');
            $('#btnSendMoneyAction').fadeIn(300);
        }
    });

    //5. ENVIO DE DINERO + MENSAJE DE CONFIRMACIÓN
    $('#sendMoneyForm').submit(function (e) {
        e.preventDefault();

        const sendAmount = parseFloat($('#sendAmount').val());
        const selectedContact = $('input[name="contactSelect"]:checked').val();

        let currentBalance = parseFloat(localStorage.getItem('walletBalance') || '60000');

        if (sendAmount > currentBalance) {
            $('#sendConfirmationContainer').html('<div class="alert alert-danger py-2 small shadow-sm">Saldo insuficiente para esta operación.</div>')
                .show().delay(1200).fadeOut(400);
            return;
        }

        $(this).find('button[type="submit"]').attr('disabled', true);

        currentBalance -= sendAmount;
        localStorage.setItem('walletBalance', currentBalance.toString());

        let transactions = JSON.parse(localStorage.getItem('walletTransactions') || '[]');
        transactions.unshift({
            tipo: 'compra',
            title: `Envio de dinero a ${selectedContact}`,
            amount: -sendAmount,
            date: 'Hoy'
        });
        localStorage.setItem('walletTransactions', JSON.stringify(transactions));

        $('#sendConfirmationContainer').html(`
            <div class="alert alert-success text-center py-2 small fw-medium shadow-sm">
                ¡Envío realizado con éxito a ${selectedContact}! Redirigiendo al menú...
            </div>
        `).show();

        setTimeout(() => {
            window.location.href = 'menu.html';
        }, 2000);
    });
});