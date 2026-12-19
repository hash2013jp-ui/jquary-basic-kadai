
$(function () {
  $("#change-color").on("click", function () {
    const colors = [
      "red",
      "blue",
      "green",
      "orange",
      "purple",
      "pink"
    ];

    const randomColor = colors[
      Math.floor(Math.random() * colors.length)
    ];

    $("#target").css("color", randomColor);
  });

  $("#change-text").on("click", function () {
    $("#target").text("Hello!");
  });

  $("#fade-out").on("click", function () {
    $("#target").fadeOut(1000);
  });

  $("#fade-in").on("click", function () {
    $("#target").fadeIn(1000);
  });

});
