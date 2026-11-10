import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";


// =====================================================
// SCENE
// =====================================================

const scene = new THREE.Scene();

const isMobile = window.innerWidth <= 700;

scene.background = new THREE.Color(0x050505);


// =====================================================
// CAMERA
// =====================================================




const camera = new THREE.PerspectiveCamera(
    isMobile ? 68 : 60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(
    0,
    2.2,
    isMobile ? 12 : 11
);

let cameraEntering = false;

let entryStartTime = 0;

const cameraStartZ = isMobile ? 12 : 11;

const cameraEndZ = isMobile ? 8.0 : 7;

const entryDuration = 4000;



// =====================================================
// RENDERER
// =====================================================

const canvas = document.querySelector("#room");
const roomTitle =
    document.querySelector(".room-title");
const projectLabel =
    document.querySelector("#project-label");
const aboutLabel =
    document.querySelector("#about-label");
const skillsLabel =
    document.querySelector("#skills-label");
const playgroundLabel =
    document.querySelector("#playground-label");
const contactLabel =
    document.querySelector("#contact-label");
const aboutOverlay =
    document.querySelector("#about-overlay");

const closeAbout =
    document.querySelector("#close-about");
const skillsOverlay =
    document.querySelector("#skills-overlay");

const closeSkills =
    document.querySelector("#close-skills");
const playgroundOverlay =
    document.querySelector("#playground-overlay");

const closePlayground =
    document.querySelector("#close-playground");
const contactOverlay =
    document.querySelector("#contact-overlay");

const closeContact =
    document.querySelector("#close-contact");
    closeSkills.addEventListener(
        "click",
        () => {
    
            skillsOverlay.classList.remove(
                "active"
            );
    
        }
    );
    closeAbout.addEventListener(
        "click",
        () => {
    
            aboutOverlay.classList.remove(
                "active"
            );
    
        }
    );
    closePlayground.addEventListener(
        "click",
        () => {
    
            playgroundOverlay.classList.remove(
                "active"
            );
    
        }
    );
    closeContact.addEventListener(
        "click",
        () => {
    
            contactOverlay.classList.remove(
                "active"
            );
    
        }
    );
const projectsOverlay =
    document.querySelector("#projects-overlay");

const closeProjects =
    document.querySelector("#close-projects");
const projectDetail =
    document.querySelector("#project-detail");

const backToProjects =
    document.querySelector("#back-to-projects");
    const projects =
    document.querySelectorAll(".project");
    const projectData = {

        project1: {

            number: "PROJECT 01",
        
            title: "BODYSIM AI",
        
            description:
                "An AI-powered fitness simulation platform featuring interactive 3D body visualization, exercise and nutrition guidance, and what-if progress projections.",
        
            tech:
                "React · TypeScript · Tailwind CSS · Three.js · React Three Fiber · Zustand · Recharts",
        
            live: "https://bodysimai.netlify.app/",
        
            github: "https://github.com/shashwatyash15/BodySim-AI"
        
        },
    
        
    
        
    
    };

    projects.forEach((project) => {

        project.addEventListener(
            "click",
            () => {
    
                const projectId =
                    project.dataset.project;
    
                const data =
                    projectData[projectId];
    
                
                document.querySelector(
                    "#detail-title"
                ).textContent =
                    data.title;
    
    
                document.querySelector(
                    ".detail-number"
                ).textContent =
                    data.number;
    
    
                document.querySelector(
                    "#detail-description"
                ).textContent =
                    data.description;
    
    
                document.querySelector(
                    "#detail-tech"
                ).textContent =
                    data.tech;
    
    
                document.querySelector(
                    "#live-link"
                ).href =
                    data.live;
    
    
                document.querySelector(
                    "#github-link"
                ).href =
                    data.github;
    
    
                projectDetail.classList.add(
                    "active"
                );
    
    
                projectsOverlay.classList.remove(
                    "active"
                );
    
            }
        );
    
    });
backToProjects.addEventListener(
    "click",
    () => {

        projectDetail.classList.remove(
            "active"
        );

        projectsOverlay.classList.add(
            "active"
        );

    }
);
const renderer = new THREE.WebGLRenderer({

    canvas: canvas,

    antialias: true

});


renderer.setSize(
    window.innerWidth,
    window.innerHeight
);
setTimeout(() => {

    // Room appears
    canvas.style.opacity = "1";

    // Title appears
    roomTitle.style.opacity = "1";

    // Camera starts entering
    cameraEntering = true;

    entryStartTime = performance.now();


    // Title disappears after 3 seconds

    setTimeout(() => {

        roomTitle.style.opacity = "0";

    }, 3000);


}, 7500);

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.shadowMap.enabled = true;

renderer.shadowMap.type =
    THREE.PCFSoftShadowMap;

// =====================================================
// SHOW ROOM AFTER INTRO
// =====================================================


// =====================================================
// LIGHTING
// =====================================================

// Soft overall light

const ambientLight =
    new THREE.AmbientLight(
        0xffffff,
        0.25
    );

scene.add(ambientLight);


// Main ceiling light

const ceilingLight =
    new THREE.PointLight(
        0xffffff,
        30,
        15
    );

ceilingLight.position.set(
    0,
    5.5,
    0
);

ceilingLight.castShadow = true;

scene.add(ceilingLight);


// Warm desk lamp light

const lampLight =
    new THREE.PointLight(
        0xffb45c,
        15,
        7
    );

lampLight.position.set(
    -1.5,
    2.5,
    -1
);

lampLight.castShadow = true;

scene.add(lampLight);


// =====================================================
// MATERIALS
// =====================================================

const floorMaterial =
    new THREE.MeshStandardMaterial({

        color: 0x171717,

        roughness: 0.8

    });


const wallMaterial =
    new THREE.MeshStandardMaterial({

        color: 0x101010,

        roughness: 0.9

    });


const woodMaterial =
    new THREE.MeshStandardMaterial({

        color: 0x3a2920,

        roughness: 0.7

    });


const blackMaterial =
    new THREE.MeshStandardMaterial({

        color: 0x050505,

        roughness: 0.5

    });


const whiteMaterial =
    new THREE.MeshStandardMaterial({

        color: 0xe8e5df,

        roughness: 0.5

    });


// =====================================================
// FLOOR
// =====================================================

const floorGeometry =
    new THREE.PlaneGeometry(
        12,
        12
    );

const floor =
    new THREE.Mesh(
        floorGeometry,
        floorMaterial
    );

floor.rotation.x =
    -Math.PI / 2;

floor.receiveShadow = true;

scene.add(floor);


// =====================================================
// BACK WALL
// =====================================================

const backWallGeometry =
    new THREE.PlaneGeometry(
        12,
        6
    );

const backWall =
    new THREE.Mesh(
        backWallGeometry,
        wallMaterial
    );

backWall.position.set(
    0,
    3,
    -3
);

backWall.receiveShadow = true;

scene.add(backWall);


// =====================================================
// LEFT WALL
// =====================================================

const leftWall =
    new THREE.Mesh(
        backWallGeometry,
        wallMaterial
    );

leftWall.rotation.y =
    Math.PI / 2;

leftWall.position.set(
    -6,
    3,
    0
);

scene.add(leftWall);


// =====================================================
// RIGHT WALL
// =====================================================

const rightWall =
    new THREE.Mesh(
        backWallGeometry,
        wallMaterial
    );

rightWall.rotation.y =
    -Math.PI / 2;

rightWall.position.set(
    6,
    3,
    0
);

scene.add(rightWall);


// =====================================================
// CEILING
// =====================================================

const ceiling =
    new THREE.Mesh(
        new THREE.PlaneGeometry(
            12,
            12
        ),
        wallMaterial
    );

ceiling.rotation.x =
    Math.PI / 2;

ceiling.position.y = 6;

scene.add(ceiling);


// =====================================================
// DESK
// =====================================================

// Desk top

const deskTop =
    new THREE.Mesh(

        new THREE.BoxGeometry(
            1.2,
            0.12,
            0.8
        ),

        woodMaterial

    );

deskTop.position.set(
    0,
    2,
    -1.8
);

deskTop.castShadow = true;

deskTop.receiveShadow = true;

scene.add(deskTop);


// Desk legs

function createDeskLeg(x) {

    const leg =
        new THREE.Mesh(

            new THREE.BoxGeometry(
                0.2,
                2,
                0.2
            ),

            woodMaterial

        );

    leg.position.set(
        x,
        1,
        -1.8
    );

    leg.castShadow = true;

    scene.add(leg);

}

createDeskLeg(-1.7);

createDeskLeg(1.7);


// =====================================================
// MONITOR
// =====================================================

// Monitor body




// Monitor screen

const screen =
    new THREE.Mesh(

        new THREE.PlaneGeometry(
            1.8,
            1
        ),

        new THREE.MeshBasicMaterial({

            color: 0x202020

        })

    );

screen.position.set(
    0,
    2.8,
    -1.88
);

scene.add(screen);


// Monitor stand

// =====================================================
// MONITOR
// =====================================================

const monitor =
    new THREE.Mesh(

        new THREE.BoxGeometry(
            2,
            1.2,
            0.15
        ),

        blackMaterial

    );

monitor.position.set(
    0,
    2.8,
    -1.8
);

monitor.castShadow = true;

scene.add(monitor);

monitor.userData.type = "projects";

monitor.material.emissive =
    new THREE.Color(0x111111);

// =====================================================
// CHAIR
// =====================================================

// Seat

const chairSeat =
    new THREE.Mesh(

        new THREE.BoxGeometry(
            1.5,
            0.25,
            1.5
        ),

        blackMaterial

    );

chairSeat.position.set(
    0,
    1,
    0
);

chairSeat.castShadow = true;

scene.add(chairSeat);


// Chair back

const chairBack =
    new THREE.Mesh(

        new THREE.BoxGeometry(
            1.5,
            2,
            0.25
        ),

        blackMaterial

    );

chairBack.position.set(
    0,
    2,
    0.65
);

chairBack.castShadow = true;

scene.add(chairBack);


// =====================================================
// LAMP
// =====================================================

// Lamp stand

const lampStand =
    new THREE.Mesh(

        new THREE.CylinderGeometry(
            0.04,
            0.04,
            1
        ),

        blackMaterial

    );

lampStand.position.set(
    -1.5,
    2.6,
    -1.8
);

scene.add(lampStand);


// Lamp shade

const lampShade =
    new THREE.Mesh(

        new THREE.ConeGeometry(
            0.35,
            0.45,
            32
        ),

        new THREE.MeshStandardMaterial({

            color: 0xb8864a,

            emissive: 0x4a2a10

        })

    );

lampShade.position.set(
    -1.5,
    3.1,
    -1.8
);

scene.add(lampShade);
lampShade.userData.type = "skills";


// =====================================================
// NOTEBOOK
// =====================================================

const notebook =
    new THREE.Mesh(

        new THREE.BoxGeometry(
            0.8,
            0.08,
            0.6
        ),

        new THREE.MeshStandardMaterial({
            color: 0xeeeeee,
            roughness: 0.8
        })

    );

notebook.position.set(
    1.2,
    2.18,
    -1.8
);

notebook.rotation.y = 0.2;

notebook.castShadow = true;

scene.add(notebook);
notebook.userData.type = "about";


// =====================================================
// HEADPHONES
// =====================================================

const headphoneBand =
    new THREE.Mesh(

        new THREE.TorusGeometry(
            0.55,
            0.10,
            16,
            32,
            Math.PI
        ),

        blackMaterial

    );

    headphoneBand.position.set(
        2.2,
        2.6,
        -1.7
    );
    const leftEarCup =
    new THREE.Mesh(

        new THREE.CylinderGeometry(
            0.16,
            0.16,
            0.12,
            24
        ),

        blackMaterial

    );

leftEarCup.rotation.z =
    Math.PI / 2;

leftEarCup.position.set(
    1.65,
    2.35,
    -1.8
);

scene.add(leftEarCup);
const rightEarCup =
    new THREE.Mesh(

        new THREE.CylinderGeometry(
            0.16,
            0.16,
            0.12,
            24
        ),

        blackMaterial

    );

rightEarCup.rotation.z =
    Math.PI / 2;

rightEarCup.position.set(
    2.75,
    2.35,
    -1.8
);

scene.add(rightEarCup);

scene.add(headphoneBand);

headphoneBand.userData.type = "playground";


// =====================================================
// DOOR
// =====================================================

const door =
    new THREE.Mesh(

        new THREE.BoxGeometry(
            1.6,
            3.5,
            0.15
        ),

        new THREE.MeshStandardMaterial({

            color: 0x242424

        })

    );

door.position.set(
    4,
    1.75,
    -2.9
);

door.castShadow = true;

scene.add(door);


// Door handle

const handle =
    new THREE.Mesh(

        new THREE.SphereGeometry(
            0.08,
            16,
            16
        ),

        new THREE.MeshStandardMaterial({

            color: 0xb89562

        })

    );

handle.position.set(
    3.5,
    1.8,
    -2.8
);

scene.add(handle);


// =====================================================
// CAMERA MOVEMENT
// =====================================================

let mouseX = 0;

let mouseY = 0;
const raycaster = new THREE.Raycaster();

const mouse = new THREE.Vector2();

let hoveredObject = null;

window.addEventListener(
    "mousemove",
    (event) => {

        mouseX =
            (event.clientX /
                window.innerWidth) *
            2 - 1;

        mouseY =
            (event.clientY /
                window.innerHeight) *
            2 - 1;


        mouse.x = mouseX;

        mouse.y = -mouseY;

    }
);
// ===============================
// MOBILE TOUCH
// ===============================

let selectedMobileObject = null;

window.addEventListener(
    "touchstart",
    (event) => {

        if (event.touches.length === 0) {
            return;
        }

        const touch = event.touches[0];

        mouse.x =
            (touch.clientX /
                window.innerWidth) * 2 - 1;

        mouse.y =
            -(touch.clientY /
                window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(
            mouse,
            camera
        );

        const intersects =
            raycaster.intersectObjects([
                monitor,
                notebook,
                lampShade,
                headphoneBand,
                leftEarCup,
                rightEarCup,
                door
            ]);

        if (intersects.length === 0) {
            return;
        }

        let object =
            intersects[0].object;


        // =========================
        // HEADPHONES
        // =========================

        if (
            object === leftEarCup ||
            object === rightEarCup
        ) {
            object = headphoneBand;
        }


        // =========================
        // SECOND TAP → OPEN
        // =========================

        if (selectedMobileObject === object) {

            if (object === monitor) {

                openProjects();

            }

            else if (object === notebook) {

                aboutOverlay.classList.add(
                    "active"
                );

            }

            else if (object === lampShade) {

                skillsOverlay.classList.add(
                    "active"
                );

            }

            else if (object === headphoneBand) {

                playgroundOverlay.classList.add(
                    "active"
                );

            }

            else if (object === door) {

                contactOverlay.classList.add(
                    "active"
                );

            }

            selectedMobileObject = null;

            return;
        }


        // =========================
        // FIRST TAP → SELECT
        // =========================

        selectedMobileObject = object;


        // Hide all labels

        projectLabel.classList.remove("show");
        aboutLabel.classList.remove("show");
        skillsLabel.classList.remove("show");
        playgroundLabel.classList.remove("show");
        contactLabel.classList.remove("show");


        // Show selected label

        if (object === monitor) {

            projectLabel.classList.add("show");

            updateLabelPosition(
                monitor,
                projectLabel
            );

        }

        else if (object === notebook) {

            aboutLabel.classList.add("show");

            updateLabelPosition(
                notebook,
                aboutLabel
            );

        }

        else if (object === lampShade) {

            skillsLabel.classList.add("show");

            updateLabelPosition(
                lampShade,
                skillsLabel
            );

        }

        else if (object === headphoneBand) {

            playgroundLabel.classList.add("show");

            updateLabelPosition(
                headphoneBand,
                playgroundLabel
            );

        }

        else if (object === door) {

            contactLabel.classList.add("show");

            updateLabelPosition(
                door,
                contactLabel,
                0.8
            );

        }

    }
);
window.addEventListener(
    "click",
    () => {
         // MOBILE CLICK DISABLE
         if (window.innerWidth <= 700) {
            return;
        }


        if (hoveredObject === monitor) {

            openProjects();

        }

        else if (hoveredObject === notebook) {

            aboutOverlay.classList.add(
                "active"
            );

        }
        else if (hoveredObject === lampShade) {

            skillsOverlay.classList.add(
                "active"
            );
        
        }
        else if (hoveredObject === headphoneBand) {

            playgroundOverlay.classList.add(
                "active"
            );
        
        }
        else if (hoveredObject === door) {

            contactOverlay.classList.add(
                "active"
            );
        
        }
       

    }
);
function openProjects() {

    projectsOverlay.classList.add(
        "active"
    );

}
closeProjects.addEventListener(
    "click",
    () => {

        projectsOverlay.classList.remove(
            "active"
        );

    }
);



// =====================================================
// ANIMATION
// =====================================================

function animate() {

    requestAnimationFrame(animate);


    // =========================================
    // CAMERA ENTRY
    // =========================================

    if (cameraEntering) {

        const elapsed =
            performance.now() - entryStartTime;


        let progress =
            elapsed / entryDuration;


        if (progress >= 1) {

            progress = 1;

            cameraEntering = false;

        }


        // Smooth easing

        const eased =
            1 - Math.pow(1 - progress, 3);


        // Camera moves forward

        camera.position.z =
            cameraStartZ +
            (cameraEndZ - cameraStartZ) *
            eased;


        // Keep camera centered

        camera.position.x = 0;

        camera.position.y = 2.2;

    }


    // =========================================
    // MOUSE MOVEMENT
    // =========================================

    if (!cameraEntering) {

        camera.position.x +=
            (mouseX * 1.0 -
                camera.position.x) *
            0.04;


        camera.position.y +=
            (2.2 - mouseY * 0.6 -
                camera.position.y) *
            0.04;

    }


    // =========================================
    // CAMERA LOOK
    // =========================================

    camera.lookAt(
        window.innerWidth < 360 ? 2.8 : (isMobile ? 1 : 0),
        2,
        -1
    );
    raycaster.setFromCamera(
        mouse,
        camera
    );
    
    const intersects =
    raycaster.intersectObjects([
        monitor,
        notebook,
        lampShade,
        headphoneBand,
        leftEarCup,
        rightEarCup,
        door
    ]);
    
    if (intersects.length > 0) {

        hoveredObject =
            intersects[0].object;
    
    } else {
    
        hoveredObject = null;
    
    }
    if (hoveredObject === monitor) {

        monitor.material.emissive.set(
            0x332211
        );
    
        projectLabel.classList.add(
            "show"
        );
    
        aboutLabel.classList.remove(
            "show"
        );
    
        skillsLabel.classList.remove(
            "show"
        );
    
        updateLabelPosition(
            monitor,
            projectLabel
        );
    
    }
    
    else if (hoveredObject === notebook) {
    
        notebook.material.emissive.set(
            0x222222
        );
    
        aboutLabel.classList.add(
            "show"
        );
    
        projectLabel.classList.remove(
            "show"
        );
    
        skillsLabel.classList.remove(
            "show"
        );
    
        updateLabelPosition(
            notebook,
            aboutLabel
        );
    
    }
    
    else if (hoveredObject === lampShade) {
    
        lampShade.material.emissive.set(
            0x8a4a18
        );
    
        skillsLabel.classList.add(
            "show"
        );
    
        projectLabel.classList.remove(
            "show"
        );
    
        aboutLabel.classList.remove(
            "show"
        );
    
        updateLabelPosition(
            lampShade,
            skillsLabel
        );
    
    }
    else if (hoveredObject === headphoneBand ||
        hoveredObject === leftEarCup ||
        hoveredObject === rightEarCup) {

        playgroundLabel.classList.add(
            "show"
        );
    
        projectLabel.classList.remove(
            "show"
        );
    
        aboutLabel.classList.remove(
            "show"
        );
    
        skillsLabel.classList.remove(
            "show"
        );
    
        updateLabelPosition(
            headphoneBand,
            playgroundLabel
        );
    
    }
    else if (hoveredObject === door) {

        projectLabel.classList.remove("show");
    
        aboutLabel.classList.remove("show");
    
        skillsLabel.classList.remove("show");
    
        playgroundLabel.classList.remove("show");
    
        // contact label
        contactLabel.classList.add("show");
    
        updateLabelPosition(
            door,
            contactLabel,
            0.8
        );
    
    }
    
    else {
    
        monitor.material.emissive.set(
            0x000000
        );
    
        notebook.material.emissive.set(
            0x000000
        );
    
        lampShade.material.emissive.set(
            0x4a2a10
        );
    
        projectLabel.classList.remove(
            "show"
        );
    
        aboutLabel.classList.remove(
            "show"
        );
    
        skillsLabel.classList.remove(
            "show"
        );
        playgroundLabel.classList.remove(
            "show"
        );
        contactLabel.classList.remove(
            "show"
        );
    
    }

    // =========================================
    // RENDER
    // =========================================

    renderer.render(
        scene,
        camera
    );

}
function updateLabelPosition(object, label, offset = 0.2) {

    const position =
        object.position.clone();

    position.y += offset;

    position.project(camera);

    const x =
        (position.x * 0.5 + 0.5) *
        window.innerWidth;

    const y =
        (-position.y * 0.5 + 0.5) *
        window.innerHeight;

    label.style.left = `${x}px`;

    label.style.top = `${y}px`;
}
animate();


// =====================================================
// RESPONSIVE
// =====================================================

window.addEventListener(
    "resize",
    () => {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;

        camera.fov =
            window.innerWidth <= 700
                ? 72
                : 60;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    }
);