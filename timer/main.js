let timer;
let ms = 0;
let s = 0;
let m = 0;
let h = 0;

$(".start").click(function() {
    $(".start").prop("disabled", true);
    $(".stop,.reset").prop("disabled", false);

    timer = setInterval(function() {
        ms ++;

        if(ms > 99){
            ms = 0;
            s ++;
        }

        if(s > 59){
            s = 0;
            m ++;
        }

        if(m > 59){
            m = 0;
            h ++;
        }

        $(".millisecond").text(ms);
        $(".second").text(s);
        $(".minute").text(m);
        $(".hour").text(h);

    },100);
});

$(".stop").click(function() {
    $(".stop").prop("disabled", true);
    $(".start,.reset").prop("disabled", false);

    clearInterval(timer);
});

$(".reset").click(function() {
    $(".stop,.reset").prop("disabled", true);
    $(".start").prop("disabled", false);

    $(".millisecond,.second,.minute,.hour").text(0);
});