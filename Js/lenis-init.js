// Initialize Lenis
const lenis = new Lenis({ autoRaf: true, autoToggle: true, anchors: true, allowNestedscroll: true, naiveDimensions: true, StopInertiaOnNavigate: true });

// Listen for the Scroll event and log the event data
lenis.on('scroll', (e) => {
  console.log(e);
});