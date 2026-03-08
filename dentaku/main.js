$("button").click(function() {
    let value = $(this).text();
    let display = $(".calculation");

    if(value === "AC") {
        display.text("0");
        return;
    };

    if(value === "="){
        let result = eval(display.text());
        display.text(result);
        return;
    }

    if(display.text() === "0"){
        display.text(value);
    }else{
        display.append(value);
    }

});