const cursor = document.querySelector(".cursor");
const hoverText = document.querySelector(".hovertext");
const hero = document.querySelector(".hero");
const text = document.querySelector(".text");
const blurcursor = document.querySelector('.blur-cursor')
const about = document.querySelector('.aboutme')

// cursor follow (smooth)
document.addEventListener("mousemove", (e) => {
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.5,
    ease: "power2.out"
  });
  gsap.to(blurcursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 1,
    ease: "power2.out"
  });
});

about.addEventListener('mousemove', function () {
  blurcursor.style.backgroundColor = "#eb5a39"
  blurcursor.style.width = "400px"
  blurcursor.style.height = "400px"
  blurcursor.style.filter = "blur(0px)"
  cursor.style.backgroundColor = "transparent"
  document.querySelector('.reveal-text span').style.color = "skyblue"
  document.querySelector('.reveal-text').style.opacity = 1
  document.querySelector('.reveal-text').style.color = "#ffffff"
  document.querySelector('.reveal-text').style.opacity = 1

  gsap.to('.aboutme', {
    duration: 2
  })
})
about.addEventListener('mouseleave', function () {
  blurcursor.style.backgroundColor = ""
  blurcursor.style.width = ""
  blurcursor.style.height = ""
  blurcursor.style.filter = "blur(30px)"
  cursor.style.backgroundColor = ""
  document.querySelector('.reveal-text span').style.color = ""
  document.querySelector('.reveal-text').style.color = ""

})
hero.addEventListener("mousemove", (e) => {
  const rect = hero.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const textRect = text.getBoundingClientRect();

  const insideText =
    e.clientX >= textRect.left &&
    e.clientX <= textRect.right &&
    e.clientY >= textRect.top &&
    e.clientY <= textRect.bottom;

  if (insideText) {
    // 🔥 reveal
    gsap.to(hoverText, {
      clipPath: `circle(180px at ${x}px ${y}px)`,
      duration: 2,
      ease: "power3.out"
    });

    // 🔥 cursor hide (smooth)
    gsap.to(cursor, {
      scale: 0,
      duration: 1
    });

  } else {
    // ❌ hide reveal
    gsap.to(hoverText, {
      clipPath: "circle(0px at 50% 50%)",
      duration: 0.3,
      ease: "power3.out"
    });

    // 🔥 cursor normal
    gsap.to(cursor, {
      scale: 1,
      duration: 1
    });
  }
});

// hero leave
hero.addEventListener("mouseleave", () => {
  gsap.to(hoverText, {
    clipPath: "circle(0px at 50% 50%)",
    duration: 0.3
  });

  gsap.to(cursor, {
    scale: 1,
    duration: 0.3
  });
});

let iKnow = document.querySelectorAll('.whatiknow h1')
iKnow.forEach(function (elem) {
  elem.addEventListener('mouseenter', function(){
    elem.style.backgroundColor = "#EB5939"
    elem.style.opacity = 1;
    elem.style.color = "#000"
  })
  elem.addEventListener('mouseleave', function(){
    elem.style.backgroundColor = "transparent"
    elem.style.opacity = 0.6;
    elem.style.color = ""
  })
})

let recent = document.querySelectorAll('.recent .full h2')
let full = document.querySelectorAll('.recent .full')

recent.forEach(function(elem, idx) {
  elem.addEventListener("mouseenter",function() {
    full[idx+1].style.backgroundColor = "#EB5939"
    elem.style.color = "transparent"
    elem.style.webkitTextStroke = "1px black"
    elem.style.color = "transparent"
  })
  elem.addEventListener("mouseleave",function() {
    full[idx+1].style.backgroundColor = ""
    elem.style.color = ""
  })
})

gsap.registerPlugin(ScrollTrigger);

gsap.to(".bg", {
  y: 150,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});


// gsap.to(".just", {
//   scale: 1,
//   y: -100,
//   duration: 2,
//   ease: "power2.out",
//   scrollTrigger: {
//     trigger: ".mywork",
//     start: "top center",
//     end: "bottom center",
//     scrub: true
//   }
// });


// gsap.to(".big", {
//   scale: 1,
//   y: -100,
//   duration: 2,
//   ease: "power2.out",
//   scrollTrigger: {
//     trigger: ".mywork",
//     start: "top center",
//     end: "bottom center",
//     scrub: true
//   }
// });



// gsap.to(".background", {
//   y: 150,
//   ease: "none",
//   scrollTrigger: {
//     trigger: ".mywork",
//     start: "top top",
//     end: "bottom top",
//     scrub: true
//   }
// });

