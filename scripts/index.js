window.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("image-track");

  window.onmousedown = (e) => {
    track.dataset.mouseDownAt = e.clientX;
  };

  window.onmouseup = () => {
    track.dataset.mouseDownAt = "0";
    track.dataset.prevPercentage = track.dataset.percentage || "0";
  };

  window.onmousemove = (e) => {
    console.log("worked");
    if (track.dataset.mouseDownAt === "0") return;

    console.log(track.dataset.mouseDownAt, "track.dataset.mouseDownAt");
    const mouseDelta = parseFloat(track.dataset.mouseDownAt) - e.clientX;
    console.log(track.dataset.mouseDownAt, "mouseDownAt");
    const maxDelta = window.innerWidth / 2;

    const percentage = (mouseDelta / maxDelta) * -100;
    const rawNextPercentage =
      parseFloat(track.dataset.prevPercentage) + percentage;
    const nextPercentage = Math.max(Math.min(rawNextPercentage, 0), -100);

    track.dataset.percentage = nextPercentage;

    track.animate(
      {
        transform: `translate(${nextPercentage}%, -10%)`,
      },
      { duration: 1200, fill: "forwards" }
    );

    for (const image of track.getElementsByClassName("image")) {
      image.animate(
        {
          objectPosition: `${100 + nextPercentage}% center`,
        },
        { duration: 1200, fill: "forwards" }
      );
    }
  };
});
