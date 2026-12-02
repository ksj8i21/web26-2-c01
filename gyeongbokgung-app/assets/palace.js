$(document).on("pagecontainerbeforehide", function (event, ui) {
  ui.prevPage.find("video, audio").each(function () {
    this.pause();
  });
  ui.prevPage.find("iframe").each(function () {
    this.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', "*");
  });
});

$(document).on("click", ".photo-link", function () {
  var title = $(this).attr("data-title");
  $("#largePhoto").attr({ src: $(this).attr("data-src"), alt: title });
  $("#largeTitle").text(title);
});
