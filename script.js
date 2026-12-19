const PROJECTS = {
  ucsd: {
    tag: "M.Sc. Thesis · Serra Lab, UC San Diego & Politecnico di Milano · 2026–2027",
    title: "Multiscale Fluid Transport & Swimmer Clustering",
    lead: "Investigating how small-scale ocean turbulence and submesoscale fronts govern the spatial clustering of swimming microorganisms, bridging microscale orientation dynamics (μm) to large-scale ocean transport (km).",
    bullets: [
      "Formulated a multiscale reduced-order modeling pipeline linking microscale gyrotactic swimmer orientation in 3D turbulence to vertical drift in submesoscale ocean fronts.",
      "Compared Eulerian concentration models and Lagrangian particle ensembles under diurnal forcing and wind-driven vertical mixing.",
      "Evaluated Lagrangian Coherent Structures (FTLE and flow-map Jacobian) as predictors of surface accumulation, and explored optimal control strategies in confined flows."
    ],
    media: [
      {
        type: "video",
        src: "assets/ocean_box3d.mp4",
        poster: "assets/ocean_box3d.png",
        caption: "3D submesoscale ocean front evolution under wind and diurnal buoyancy forcing."
      },
      {
        type: "video",
        src: "assets/ocean_surface.mp4",
        caption: "Surface buoyancy, vertical vorticity, and horizontal convergence filaments driving accumulation."
      }
    ]
  },
  crazyflie: {
    tag: "Student Researcher · Laboratoire Ampère (CNRS), École Centrale de Lyon · 2026",
    title: "Crazyflie 2.1 Brushless — Nonlinear System Identification",
    lead: "Validated and refined a 6-DoF nonlinear dynamic model of a sub-50g nano-quadrotor using both the IDSIA benchmark dataset and custom motion-captured laboratory flights.",
    bullets: [
      "Modeled the complete physical chain: motor electrical inputs → first-order actuation dynamics → 6-DoF rigid-body dynamics with aerodynamic coupling.",
      "Identified aerodynamic roll/pitch moment coupling via nonlinear least squares, reducing torque-residual RMS by 23–46% across experimental trajectories.",
      "Introduced per-motor hover thrust calibration and isolated the PWM-to-thrust actuation chain as the dominant bottleneck for open-loop trajectory prediction."
    ],
    media: [
      {
        type: "image",
        light: true,
        src: "assets/crazyflie_s15.png",
        caption: "Roll and pitch torque residuals captured by the identified aerodynamic coupling term."
      },
      {
        type: "image",
        light: true,
        src: "assets/crazyflie_s33.png",
        caption: "Open-loop position and velocity prediction over 0.5 s: nominal model vs. per-motor hover-calibrated model."
      }
    ]
  },
  smartboa: {
    tag: "Co-Lead (3-student team) · Politecnico di Milano, Project M.A.R.E. · 2025",
    title: "SMARTBOA — Low-Cost Marine Sensing Prototype",
    lead: "Designed, built, and deployed a vessel-towed underwater sensing probe from scratch in ~2 months on a €1.5k budget, validated in open-sea trials in Zakynthos, Greece.",
    bullets: [
      "Achieved 10 m watertight sealing with a 3D-printed, fiberglass-laminated modular hull and flat-gasket compression.",
      "Built and hand-soldered the Arduino-based multi-sensor acquisition electronics (pH, ORP, dissolved oxygen, temperature, pressure, IMU) with timestamped microSD logging.",
      "Developed a Python pipeline to synchronize asynchronous onboard GPS tracks with submerged sensor logs into the interactive map below."
    ],
    media: [
      {
        type: "map",
        src: "assets/smartboa_map.html",
        caption: "Interactive Zakynthos field-deployment map (zoom, click data points, and toggle temperature / pH / ORP / dissolved oxygen layers)."
      },
      {
        type: "image",
        src: "assets/smartboa_1.jpg",
        caption: "Modular 3D-printed hull prior to resin lamination and sea trials."
      }
    ]
  },
  ocp: {
    tag: "Mechatronics Coursework · Politecnico di Milano",
    title: "Nonlinear Optimal Control, LQR & Online Friction Estimation",
    lead: "End-to-end optimal control, feedback stabilization, and nonlinear estimation pipeline for a 2D vehicle subject to quadratic aerodynamic drag, rolling friction, and obstacle constraints.",
    bullets: [
      "Solved nonlinear optimal control problems via both indirect (adjoint equations) and direct transcription methods with hard obstacle constraints and minimum-time formulations.",
      "Designed an LQR feedback controller to track the nominal trajectory under disturbances and initial-state uncertainty.",
      "Implemented an Extended Kalman Filter (EKF) to reconstruct unmeasured heading and velocity from noisy position readings and estimate the unknown friction coefficient online."
    ],
    media: [
      {
        type: "video",
        light: true,
        src: "assets/ocp_direct.mp4",
        caption: "Direct optimal control trajectory navigating around a circular obstacle under hard constraints."
      },
      {
        type: "image",
        light: true,
        src: "assets/ekf_friction.png",
        caption: "Online EKF convergence of the unknown rolling friction parameter from noisy position measurements."
      },
      {
        type: "image",
        light: true,
        src: "assets/ocp_control.png",
        caption: "Control effort comparison between soft penalty and hard obstacle constraint formulations."
      }
    ]
  },
  av: {
    tag: "Autonomous Vehicles Final Project · Politecnico di Milano",
    title: "ROS2 SLAM, Scalable A* & Adaptive Pure Pursuit",
    lead: "Full autonomous navigation stack for a TurtleBot3 in ROS2 and Gazebo, from occupancy-grid SLAM to memory-efficient path planning and closed-loop tracking.",
    bullets: [
      "Built occupancy-grid maps via ROS2 slam_toolbox and computed collision-free configuration space using morphological obstacle inflation.",
      "Refactored A* from an O(N²) adjacency matrix (~64 GB at 300×300) to an N×8 neighbor-list structure (~11.5 MB), cutting runtime by 70.6% even on small maps.",
      "Implemented a Simulink Pure Pursuit controller with curvature-adaptive velocity saturation to respect physical angular-rate limits."
    ],
    media: [
      {
        type: "image",
        light: true,
        src: "assets/av_fig_8.png",
        caption: "High-resolution 300×300 A* exploration-order heatmap and shortest path."
      },
      {
        type: "image",
        light: true,
        src: "assets/av_fig_15.png",
        caption: "Configuration-space obstacle inflation and resulting collision-free A* trajectory."
      }
    ]
  },
  fish: {
    tag: "Bioinspired Robotics Team Project (5 students) · Politecnico di Milano",
    title: "Carangiform Bioinspired Robotic Fish",
    lead: "Conceptual and mechatronic design of a wire-driven carangiform robotic fish inspired by Scomber japonicus, integrating fluid-structure sizing with a waterproof autonomous hull.",
    bullets: [
      "Personal focus: mechanical hull architecture, waterproofing (flat EPDM gaskets, neutral buoyancy/ballast), motor & battery sizing, and dual-core ESP32 electronics/sensor stack.",
      "Integrated magnetic-disc torque transmission for pectoral fins to eliminate dynamic shaft seals underwater.",
      "Aligned mechanical and actuator specs with the team's Discrete Vortex Method (DVM) propulsion and stiffness-optimization model."
    ],
    media: [
      {
        type: "image",
        light: true,
        src: "assets/fish_s1.png",
        caption: "Translucent CAD cutaway showing internal electronics bay, pectoral actuators, battery, and flexible tail spine."
      },
      {
        type: "image",
        light: true,
        src: "assets/fish_s48.png",
        caption: "Exploded mechanical assembly with modular waterproof sections and flat-gasket interfaces."
      }
    ]
  }
};

const backdrop = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");

function renderMediaItem(item) {
  const lightClass = item.light ? " light-bg" : "";
  if (item.type === "video") {
    return `
      <figure class="modal-figure${lightClass}">
        <video src="${item.src}" ${item.poster ? `poster="${item.poster}"` : ""} controls autoplay muted loop playsinline></video>
        <figcaption class="modal-caption">${item.caption}</figcaption>
      </figure>
    `;
  }
  if (item.type === "map") {
    return `
      <figure class="modal-figure">
        <iframe class="map-frame" src="${item.src}" title="SMARTBOA Interactive Map" loading="lazy"></iframe>
        <figcaption class="modal-caption">
          ${item.caption}<br/>
          <a class="modal-btn" href="${item.src}" target="_blank" rel="noopener">Open full-screen map &nearr;</a>
        </figcaption>
      </figure>
    `;
  }
  return `
    <figure class="modal-figure${lightClass}">
      <img src="${item.src}" alt="${item.caption}" loading="lazy" />
      <figcaption class="modal-caption">${item.caption}</figcaption>
    </figure>
  `;
}

function openModal(projectId) {
  const p = PROJECTS[projectId];
  if (!p) return;

  modalContent.innerHTML = `
    <div class="modal-tag">${p.tag}</div>
    <h2 id="modalTitle">${p.title}</h2>
    <p class="modal-lead">${p.lead}</p>
    <ul class="modal-bullets">
      ${p.bullets.map(b => `<li>${b}</li>`).join("")}
    </ul>
    <div class="modal-media-stack">
      ${p.media.map(renderMediaItem).join("")}
    </div>
  `;

  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  modalContent.innerHTML = "";
}

document.querySelectorAll("[data-project]").forEach(card => {
  card.addEventListener("click", () => openModal(card.dataset.project));
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openModal(card.dataset.project);
    }
  });
});

modalClose.addEventListener("click", closeModal);
backdrop.addEventListener("click", e => {
  if (e.target === backdrop) closeModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && backdrop.classList.contains("open")) closeModal();
});
