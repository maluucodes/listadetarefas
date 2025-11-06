$(document).ready(function(){
    $("form").on("submit",function(e){
        e.preventDefault();

        const tarefa = $("#input-tarefa").val().trim();

        if (tarefa !=="") {
            $("#ul-lista-tarefas").append(`<li>${tarefa}</li>`);
            $("#input-tarefa").val("");
        }
    })

    $("#ul-lista-tarefas").on("click","li",function() {
        $(this).toggleClass("completo");
    })
})