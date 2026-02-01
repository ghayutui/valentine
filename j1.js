$(document).ready(function () {
    let yesScale = 1;

    const $yesButton = $(".bt1").eq(0); // Assuming first is Yes
    const $noButton = $(".bt1").eq(1);
    const $cont = $("#cont");

    // Hover effect to increase size of Yes button
    $yesButton.hover(function () {
        yesScale += 0.1;
        $(this).css("transform", `scale(${yesScale})`);
    });

    // Move No button randomly within the #cont container
    $noButton.hover(function () {
        const contWidth = $cont.width();
        const contHeight = $cont.height();
        const btnWidth = $noButton.outerWidth();
        const btnHeight = $noButton.outerHeight();

        // Generate random positions inside #cont
        const maxX = contWidth - btnWidth;
        const maxY = contHeight - btnHeight;

        const randX = Math.floor(Math.random() * maxX);
        const randY = Math.floor(Math.random() * maxY);

        $noButton.css({
            position: "absolute",
            left: randX + "px",
            top: randY + "px",
        });
    });

    // On click No – make it disappear and Yes fills #cont
    $noButton.click(function () {
        $noButton.hide();
        $yesButton.css({
            position: "absolute",
            top: "0",
            left: "0",
            width: "100%",
            height: "100%",
            fontSize: "2rem",
            borderRadius: "10px",
            transition: "all 0.5s ease",
            transform: "scale(1)", // reset any scaling
        });

        $("#demo").text("You can't say No 😘");
        $(".foott").hide(); // optional: hide the foot text
    });
});
$(document).ready(function() {
    const $yes = $('#yes');
    const $no = $('#no');
    const $gif = $('#loveGif');

    // When Yes is clicked
    $yes.click(function() {
        // Hide Yes and No buttons
        $yes.hide();
        $no.hide();

        // Show GIF
        $gif.fadeIn();   // smooth fade in effect
    });
});
