$(document).ready(function () {

    $('#bta').on('click', function () {
        const tarefa = $('#quest').val();
        const new_quest = $('<li></li>');
        $(`<li>${tarefa}</li>`).appendTo(new_quest);
        $(new_quest).appendTo('ul');

        $(new_quest).on('click', function () {
            const decoracao = $(this).css('text-decoration-line');

            if (decoracao.includes('line-through')) {
                $(this).css('text-decoration', 'none');
            } else {
                $(this).css('text-decoration', 'line-through');
            }
        });

    })
})