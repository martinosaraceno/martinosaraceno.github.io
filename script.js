const PROJECTS = {
  ucsd: {
    tag: "M.Sc. Thesis · Mattia Serra Group, UC San Diego & Politecnico di Milano · 2026–2027",
    title: "Multiscale Fluid Transport & Swimmer Clustering",
    lead: "Bridging microscale swimming orientation dynamics (μm) and submesoscale ocean transport (km) to predict spatial clustering of marine microorganisms.",
    sections: [
      {
        text: "Starting from the 3D position and orientation dynamics of a generic gyrotactic swimming microorganism transported by an incompressible fluid flow:",
        tex: [
          "\\dot{\\mathbf{x}} = \\mathbf{u}(\\mathbf{x}, t) + v_s \\mathbf{p}",
          "\\dot{\\mathbf{p}} = \\frac{1}{2B}\\left[\\hat{\\mathbf{k}} - (\\hat{\\mathbf{k}} \\cdot \\mathbf{p})\\mathbf{p}\\right] + \\frac{1}{2}\\,\\boldsymbol{\\omega} \\times \\mathbf{p} + \\alpha(\\mathbf{I} - \\mathbf{p}\\mathbf{p}^{\\mathsf{T}})\\mathbf{E}\\mathbf{p} + \\sqrt{2 D_r}\\,\\boldsymbol{\\xi}_{\\perp}"
        ],
        legend: "<b>u</b>: fluid velocity &middot; <i>v</i><sub>s</sub>: swimming speed &middot; <b>p</b>: unit heading &middot; <i>B</i>: gyrotactic reorientation time &middot; <b>&omega;</b> = &nabla;&times;<b>u</b>: vorticity &middot; <b>E</b>: rate-of-strain tensor &middot; <i>&alpha;</i>: shape factor (0 for spheres) &middot; <i>D</i><sub>r</sub>: rotational diffusivity."
      },
      {
        text: "Several modeling and simulation stages span from microscale 3D turbulence—resolved via both direct Navier–Stokes numerical solutions and synthetic Fourier flows—all the way up to ocean submesoscale fronts, solved numerically through the 3D Boussinesq equations:",
        pair: [
          {
            type: "image",
            light: true,
            src: "assets/turb_slice_30cm.gif",
            caption: "Microscale turbulence (30 × 30 cm slice, synthetic Kolmogorov Fourier flow): vorticity and comoving velocity arrows."
          },
          {
            type: "video",
            light: true,
            src: "assets/sim4_speed_box3d.mp4",
            poster: "assets/sim4_speed_box3d.png",
            caption: "Calm submesoscale ocean front (22 × 16 km, 3D Boussinesq): evolving velocity magnitude |u|."
          }
        ]
      },
      {
        text: "Swimmer clustering regions at different times are captured through <em>Lagrangian Coherent Structures</em>—specifically via the determinant of the backward flow-map deformation gradient:",
        tex: [
          "J(\\mathbf{x}, t; \\tau) = \\det\\!\\left(\\frac{\\partial \\mathbf{x}_0}{\\partial \\mathbf{x}}\\right), \\qquad \\ln J > 0 \\;\\; (\\text{Lagrangian surface convergence})"
        ],
        media: [
          {
            type: "image",
            light: true,
            src: "assets/logJ_vs_density.png",
            caption: "Day 30 comparison (1-day backward window): Lagrangian surface convergence ln(J) along trajectories (left) vs. normalized swimmer surface density (right, sim8)."
          }
        ]
      }
    ]
  },
  crazyflie: {
    tag: "Student Researcher · Laboratoire Ampère (CNRS), École Centrale de Lyon · 2026",
    title: "Crazyflie 2.1 Brushless — Nonlinear System Identification",
    lead: "Refined a 6-DoF nonlinear dynamic model of a sub-50g nano-quadrotor using both the IDSIA benchmark dataset and custom motion-captured laboratory flights.",
    sections: [
      {
        text: "The study covers the full physical chain—from PWM motor commands and first-order actuation dynamics to 6-DoF rigid-body flight mechanics—validated on the Crazyflie 2.1 Brushless platform:",
        pair: [
          {
            type: "image",
            light: true,
            src: "assets/crazyflie_drone.png",
            caption: "Crazyflie 2.1 Brushless nano-quadrotor (~40 g flying mass)."
          },
          {
            type: "image",
            light: true,
            src: "assets/crazyflie_frames.png",
            caption: "Inertial and body-fixed reference frames for 6-DoF attitude and velocity dynamics."
          }
        ]
      },
      {
        text: "Added aerodynamic moment coupling and drag terms to the rigid-body model to explain the systematic discrepancy between actuator-predicted torques and IMU-measured angular accelerations:",
        media: [
          {
            type: "image",
            light: true,
            src: "assets/crazyflie_s15.png",
            caption: "Roll and pitch torque residuals (blue) closely matched by the identified aerodynamic moment coupling terms (orange)."
          }
        ]
      },
      {
        text: "Including these aerodynamic terms markedly improved open-loop state prediction over a 0.5 s horizon (green curve vs. nominal orange dashed curve):",
        media: [
          {
            type: "image",
            light: true,
            src: "assets/crazyflie_openloop_aero.png",
            caption: "Open-loop integration of body velocities (v<sub>x</sub>, v<sub>y</sub>, v<sub>z</sub>): experimental flight data (blue), nominal model without aerodynamics (orange dashed), and enriched aerodynamic model (green)."
          }
        ]
      },
      {
        text: "Finally, proposed a per-flight, hover-calibrated actuation model (identifying individual motor thrust gains k<sub>i</sub>) to compensate static actuator imbalance—further improving open-loop position and velocity prediction (red curve):",
        pair: [
          {
            type: "image",
            light: true,
            src: "assets/crazyflie_ki_pos.png",
            caption: "World-frame position drift over 0.5 s: nominal k (green) vs. per-motor hover-calibrated k<sub>i</sub> (red)."
          },
          {
            type: "image",
            light: true,
            src: "assets/crazyflie_ki_vel.png",
            caption: "Body-frame velocity prediction over 0.5 s: nominal k (green) vs. hover-calibrated k<sub>i</sub> (red)."
          }
        ]
      }
    ]
  },
  smartboa: {
    tag: "Co-Lead (3-student team) · Politecnico di Milano, Project M.A.R.E. · 2025",
    title: "SMARTBOA — Low-Cost Marine Sensing Prototype",
    lead: "Designed, built, and deployed a vessel-towed underwater sensing probe from scratch in ~2 months on a €1.5k budget, validated in open-sea trials in Zakynthos, Greece.",
    bullets: [
      "Achieved 10 m watertight sealing with a 3D-printed, fiberglass-laminated modular hull and flat-gasket compression.",
      "Built and hand-soldered the Arduino-based multi-sensor acquisition electronics (pH, ORP, dissolved oxygen, temperature, pressure, IMU) with microSD logging.",
      "Developed a Python pipeline to synchronize asynchronous onboard GPS tracks with submerged sensor logs into the interactive map below."
    ],
    media: [
      {
        type: "image",
        light: true,
        src: "assets/smartboa_exploded.png",
        caption: "Exploded CAD assembly: rear stabilizer, waterproof internal electronics chamber, central sealing ring, and modular front sensor bay."
      },
      {
        type: "map",
        src: "assets/smartboa_map.html",
        caption: "Interactive Zakynthos sea-trial map (1,554 synchronized samples — switch between Temperature, pH, ORP, and Dissolved O₂, toggle Minimal Light / OSM / Topographic basemaps, and click any point for sensor readings)."
      },
      {
        type: "image",
        src: "assets/smartboa_1.jpg",
        caption: "Modular 3D-printed prototype prior to resin lamination and sea trials."
      }
    ]
  },
  ocp: {
    tag: "Mechatronics Coursework · Politecnico di Milano",
    title: "Nonlinear Optimal Control, LQR & EKF Parameter Estimation",
    lead: "Applied optimal control, feedback stabilization, and nonlinear state/parameter estimation to a 2D benchmark vehicle with quadratic aerodynamic drag and unknown friction.",
    sections: [
      {
        text: "Governing vehicle dynamics:",
        tex: [
          "\\dot{x} = v\\cos\\phi, \\qquad \\dot{y} = v\\sin\\phi, \\qquad \\dot{v} = \\frac{1}{m}\\left(u_1 - C_d v^2\\right), \\qquad \\dot{\\phi} = u_2"
        ],
        legend: "(<i>x</i>, <i>y</i>): position &middot; <i>v</i>: speed &middot; <i>&phi;</i>: heading &middot; <i>u</i><sub>1</sub>: thrust &middot; <i>u</i><sub>2</sub>: steering rate &middot; <i>C</i><sub>d</sub>: aerodynamic drag (extended with unknown rolling friction &mu;<sub>r</sub> in the EKF stage)."
      },
      {
        text: "<strong>Optimal Control:</strong> Solved nonlinear optimal control problems through both <em>direct</em> and <em>indirect</em> (adjoint) methods, with obstacle avoidance implemented via both soft penalties and hard constraints, including minimum-time formulations:",
        media: [
          {
            type: "video",
            light: true,
            compact: true,
            src: "assets/ocp_mintime.mp4",
            caption: "Minimum-time optimal trajectory (t<sub>f</sub> = 14.41 s) navigating around a circular obstacle."
          }
        ]
      },
      {
        text: "<strong>Linear Quadratic Regulator (LQR):</strong> Designed an LQR feedback controller to track the nominal optimal trajectory under disturbances and initial-state uncertainties:",
        media: [
          {
            type: "video",
            light: true,
            compact: true,
            src: "assets/lqr_converge.mp4",
            caption: "LQR closed-loop tracking (green) vs. disturbed open-loop trajectory (blue) around the nominal optimal path."
          }
        ]
      },
      {
        text: "<strong>Extended Kalman Filter (EKF):</strong> Reconstructed unmeasured heading and velocity from noisy position measurements while estimating the unknown rolling friction coefficient &mu;<sub>r</sub> online:",
        pair: [
          {
            type: "image",
            light: true,
            src: "assets/ekf_states.png",
            caption: "EKF state reconstruction (x, y, v, φ) comparing models with and without online friction estimation."
          },
          {
            type: "image",
            light: true,
            src: "assets/ekf_friction.png",
            caption: "Online EKF convergence of the unknown friction parameter μ<sub>r</sub> toward the true value (0.02)."
          }
        ]
      }
    ]
  },
  av: {
    tag: "Autonomous Vehicles Final Project · Politecnico di Milano",
    title: "ROS2 SLAM, Scalable A* & Adaptive Pure Pursuit",
    lead: "Developed an autonomous navigation pipeline for a TurtleBot3 in Gazebo using ROS2, Simulink, and MATLAB.",
    bullets: [
      "Built a discrete occupancy-grid map of the environment through ROS2 SLAM and applied morphological obstacle inflation to obtain the collision-free configuration space.",
      "Developed an efficient A* path planner to explore the map and find feasible paths from start to goal.",
      "Implemented a Simulink Pure Pursuit feedback controller with curvature-adaptive velocity saturation in turns to smoothly track the prescribed path."
    ],
    media: [
      {
        type: "image",
        light: true,
        src: "assets/av_slam_astar.png",
        caption: "SLAM occupancy grid with obstacle inflation, A* exploration-order heatmap, and resulting shortest path."
      },
      {
        type: "image",
        light: true,
        src: "assets/av_trajectory.png",
        caption: "Closed-loop Gazebo execution: A* reference path (blue) vs. actual robot trajectory tracked via adaptive Pure Pursuit (orange)."
      }
    ]
  },
  fish: {
    tag: "Bioinspired Robotics Team Project (5 students) · Politecnico di Milano",
    title: "Carangiform Bioinspired Robotic Fish",
    lead: "Team design of a wire-driven carangiform robotic fish inspired by Scomber japonicus, coupling propulsion efficiency modeling with full mechatronic design.",
    sections: [
      {
        text: "<strong>Fluid-Structure Propulsion (DVM):</strong> Used a Discrete Vortex Method (team fluid model) to estimate thrust and Cost of Transport (CoT), tuning caudal and tail joint stiffnesses to maximize swimming efficiency:",
        media: [
          {
            type: "video",
            light: true,
            src: "assets/fish_dvm.mp4",
            caption: "Discrete Vortex Method simulation of the oscillating carangiform tail and trailing vortex wake."
          }
        ]
      },
      {
        text: "<strong>Wire-Driven Tail Mechanism:</strong> Designed a flexible carbon-spine, wire-driven tail architecture matching the target bending stiffness:",
        media: [
          {
            type: "video",
            light: true,
            compact: true,
            src: "assets/fish_tail.mp4",
            caption: "3D CAD animation of the wire-driven flexible tail spine and internal actuation cables."
          }
        ]
      },
      {
        text: "<strong>Full Mechanical &amp; Electronic Integration:</strong> Delivered a complete robot design covering material selection, structural sizing, motor and battery sizing, waterproofing, mechanism design, and electronics design:",
        pair: [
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
            caption: "Exploded mechanical assembly with modular waterproof sections."
          }
        ]
      }
    ]
  }
};

const backdrop = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");

function renderMediaItem(item) {
  const classes = ["modal-figure"];
  if (item.light) classes.push("light-bg");
  if (item.compact) classes.push("compact");
  const cls = classes.join(" ");
  if (item.type === "video") {
    return `
      <figure class="${cls}">
        <video src="${item.src}" ${item.poster ? `poster="${item.poster}"` : ""} controls autoplay muted loop playsinline></video>
        <figcaption class="modal-caption">${item.caption}</figcaption>
      </figure>
    `;
  }
  if (item.type === "map") {
    return `
      <figure class="${cls}">
        <iframe class="map-frame" src="${item.src}" title="SMARTBOA Interactive Map" loading="lazy"></iframe>
        <figcaption class="modal-caption">
          ${item.caption}<br/>
          <a class="modal-btn" href="${item.src}" target="_blank" rel="noopener">Open full-screen map &nearr;</a>
        </figcaption>
      </figure>
    `;
  }
  return `
    <figure class="${cls}">
      <img src="${item.src}" alt="${item.caption}" loading="lazy" />
      <figcaption class="modal-caption">${item.caption}</figcaption>
    </figure>
  `;
}

function openModal(projectId) {
  const p = PROJECTS[projectId];
  if (!p) return;

  let bodyHtml = "";
  if (p.sections) {
    bodyHtml = `
      <div class="modal-section-stack">
        ${p.sections.map((sec, sIdx) => `
          <div class="modal-step">
            <p class="modal-step-text">${sec.text}</p>
            ${sec.tex ? `
              <div class="eq-block">
                ${sec.tex.map((_, tIdx) => `<div class="eq-katex" data-sec="${sIdx}" data-tex="${tIdx}"></div>`).join("")}
                ${sec.legend ? `<div class="eq-legend">${sec.legend}</div>` : ""}
              </div>
            ` : ""}
            ${sec.pair ? `<div class="modal-media-pair">${sec.pair.map(renderMediaItem).join("")}</div>` : ""}
            ${sec.media ? `<div class="modal-media-stack">${sec.media.map(renderMediaItem).join("")}</div>` : ""}
          </div>
        `).join("")}
      </div>
    `;
  } else {
    bodyHtml = `
      <ul class="modal-bullets">
        ${p.bullets.map(b => `<li>${b}</li>`).join("")}
      </ul>
      <div class="modal-media-stack">
        ${p.media.map(renderMediaItem).join("")}
      </div>
    `;
  }

  modalContent.innerHTML = `
    <div class="modal-tag">${p.tag}</div>
    <h2 id="modalTitle">${p.title}</h2>
    <p class="modal-lead">${p.lead}</p>
    ${bodyHtml}
  `;

  if (p.sections && window.katex) {
    modalContent.querySelectorAll(".eq-katex").forEach(el => {
      const texStr = p.sections[+el.dataset.sec].tex[+el.dataset.tex];
      window.katex.render(texStr, el, { displayMode: true, throwOnError: false });
    });
  }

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
