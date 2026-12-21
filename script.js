
(() => {
  // ==========================================
  // 1. MOBILE NAVIGATION
  // ==========================================

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  menuButton?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  // Close mobile menu after clicking a navigation link
  nav?.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
    });
  });


  // ==========================================
  // 2. SCROLL REVEAL ANIMATIONS
  // ==========================================

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
  });


  // ==========================================
  // 3. INTERACTIVE PRICING TABS
  // ==========================================

  const tabs = [
    ...document.querySelectorAll(".price-tab")
  ];

  tabs.forEach(tab => {

    tab.addEventListener("click", () => {

      // Update active tab
      tabs.forEach(item => {

        const active = item === tab;

        item.classList.toggle("active", active);

        item.setAttribute(
          "aria-selected",
          String(active)
        );

      });

      // Display the selected pricing section
      document.querySelectorAll(".price-panel").forEach(panel => {

        panel.hidden = panel.id !== tab.dataset.tab;

        panel.classList.toggle(
          "active",
          !panel.hidden
        );

      });

    });

  });


  // ==========================================
  // 4. AUTOMATIC SERVICE SELECTION
  // ==========================================

  const serviceSelect = document.getElementById("serviceSelect");

  document.querySelectorAll("[data-service]").forEach(link => {

    link.addEventListener("click", () => {

      const requested = link.dataset.service.toLowerCase();

      if (!serviceSelect) return;

      const options = [...serviceSelect.options];

      let match = options.find(
        option => option.text.toLowerCase() === requested
      );

      // AI services
      if (!match && requested.includes("ai")) {
        match = options.find(option =>
          option.text.startsWith("AI")
        );
      }

      // DevOps and cloud
      if (
        !match &&
        (
          requested.includes("devops") ||
          requested.includes("cloud")
        )
      ) {
        match = options.find(option =>
          option.text.startsWith("DevOps")
        );
      }

      // Website development
      if (
        !match &&
        (
          requested.includes("web") ||
          requested.includes("website")
        )
      ) {
        match = options.find(option =>
          option.text.startsWith("Website")
        );
      }

      // Software development
      if (!match && requested.includes("software")) {
        match = options.find(option =>
          option.text.startsWith("Web applications")
        );
      }

      // Branding
      if (!match && requested.includes("brand")) {
        match = options.find(option =>
          option.text.startsWith("Branding")
        );
      }

      if (match) {
        serviceSelect.value = match.value;
      }

    });

  });
  // ==========================================
  // 5. CONTACT FORM
  // ==========================================

  const projectForm = document.getElementById("projectForm");

  projectForm?.addEventListener("submit", async event => {
    event.preventDefault();

    if (!projectForm.reportValidity()) return;

    const submitButton = projectForm.querySelector(
      'button[type="submit"], input[type="submit"]'
    );

    const formNote = document.getElementById("formNote");

    const originalButtonText = submitButton
      ? submitButton.innerHTML
      : "";

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending enquiry...";
    }

    if (formNote) {
      formNote.textContent = "Sending your enquiry securely...";
      formNote.style.color = "";
    }

    try {
      const formData = new FormData(projectForm);
      const formValues = Object.fromEntries(formData.entries());

      const response = await fetch(
        "https://formsubmit.co/ajax/info@skiesaltairtechnologies.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(formValues)
        }
      );

      const result = await response.json();

      if (!response.ok || result.success !== "true") {
        throw new Error(
          result.message || "Unable to send your enquiry."
        );
      }

      projectForm.reset();

      if (formNote) {
        formNote.textContent =
          "Thank you! Your enquiry has been sent successfully. We will be in touch soon.";

        formNote.style.color = "#00dca8";
      }

    } catch (error) {
      console.error("Contact form error:", error);

      if (formNote) {
        formNote.textContent =
          error.message || "Sorry, your enquiry could not be sent. Please try again.";

        formNote.style.color = "#ff5b75";
      }

    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
      }
    }
  });

  // ==========================================
  // 6. AUTOMATIC COPYRIGHT YEAR
  // ==========================================

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
  // ==========================================
  // 7. SERVICE EXPLORER / FIVE VISUAL EXAMPLES
  // ==========================================

  const serviceDetails = {
    "Web development": {
      eyebrow: "01 / WEB ENGINEERING",
      intro: "Choose an example below to see a different website style, image and explanation. These are the kinds of digital experiences we can create for your business.",
      images: [
        { title: "Company website", image: "assets/three.png", description: "A polished company website introduces your organisation, explains what you offer and makes important information easy to find.", benefit: "Build credibility and help potential customers contact your business with confidence." },

        { title: "Online store", image: "assets/seven.jpeg", description: "An e-commerce experience presents products, categories and purchase information in a clear shopping journey.", benefit: "Let customers browse and place orders from phones, tablets and computers." },

        { title: "Campaign landing page", image: "assets/web4.avif", description: "A focused landing page gives one campaign, product or offer a clear message and a strong call to action.", benefit: "Turn advertising traffic into enquiries, registrations or sales." },

        { title: "Portfolio website", image: "assets/five.jpeg", description: "A portfolio showcases projects, skills, experience and the people behind the work.", benefit: "Show prospective clients what you can do before they even contact you." },

        { title: "Mobile-first website", image: "assets/three.png", description: "Responsive layouts adapt navigation, text, images and actions to smaller screens without losing the desktop experience.", benefit: "Give visitors a smooth experience on mobile, tablet and laptop." }
      ]
    },

    "Web applications & software": {
      eyebrow: "02 / CUSTOM SOFTWARE",
      intro: "Select a software component by its name. Each selection shows a different visual example and explains how it works.",
      images: [
        { title: "Business dashboard", image: "assets/seven.jpeg", description: "A dashboard brings business indicators, recent activity and operational summaries into one workspace.", benefit: "Understand what is happening across the business without checking multiple tools." },

        { title: "Customer portal", image: "assets/six.jpeg", description: "A secure portal gives customers a dedicated place to view information, submit requests or follow progress.", benefit: "Improve the customer experience and reduce repetitive status enquiries." },

        { title: "Database architecture", image: "assets/five.jpeg", description: "A well-structured database stores connected records in a consistent and searchable format.", benefit: "Keep business information organised and support accurate reporting." },

        { title: "Admin workspace", image: "assets/seven.jpeg", description: "An administration workspace lets authorised team members manage records, settings and daily tasks.", benefit: "Centralise operations and control access according to staff responsibilities." },

        { title: "API integrations", image: "assets/welcome.png", description: "APIs allow separate applications and services to exchange information through defined interfaces.", benefit: "Connect the tools you already use and reduce manual data entry." }
      ]
    },

    "Artificial intelligence": {
      eyebrow: "03 / APPLIED AI",
      intro: "Explore practical AI features by selecting their names. Each one has its own image and a plain-language explanation.",
      images: [
        { title: "AI website assistant", image: "assets/ai5.webp", description: "A conversational assistant can answer common questions and guide visitors using information approved by the business.", benefit: "Provide faster first-line support and help visitors find relevant information at any time." },

        { title: "Knowledge search", image: "assets/six.jpeg", description: "Retrieval-based search finds useful passages in company documents and knowledge sources before preparing an answer.", benefit: "Make internal knowledge easier to find while grounding responses in supplied information." },

        { title: "Workflow automation", image: "assets/ai6.webp", description: "Automated workflows connect steps such as form intake, classification, notifications and record updates.", benefit: "Reduce repetitive tasks and give staff more time for work that needs human attention." },

        { title: "Document intelligence", image: "assets/web3.avif", description: "Document processing can extract, organise and search useful information from forms, reports and files.", benefit: "Speed up information handling and make important details easier to retrieve." },

        { title: "Predictive analytics", image: "assets/web4.avif", description: "Analytical models examine historical data to identify patterns and produce estimates that can support planning.", benefit: "Give decision-makers additional evidence, with results checked against data quality and real-world context." }
      ]
    },


    "DevOps & cloud engineering": {
      eyebrow: "04 / DEVOPS & DELIVERY",
      intro: "Choose a delivery or infrastructure capability by name to see a dedicated image and explanation.",
      images: [
        { title: "CI/CD pipelines", image: "assets/oneee.jpeg", description: "A CI/CD pipeline automates repeatable checks, builds and deployment steps when application code changes.", benefit: "Make software releases more consistent and reduce avoidable manual deployment work." },

        { title: "Containerisation", image: "assets/ten.jpeg", description: "Containers package an application and its dependencies so it can run in a consistent environment.", benefit: "Reduce differences between development, testing and production environments." },

        { title: "Cloud infrastructure", image: "assets/one.png", description: "Cloud infrastructure provides configurable computing, storage and networking resources for applications.", benefit: "Choose resources that match application performance, availability and growth needs." },

        { title: "Linux server management", image: "assets/twelve.jpeg", description: "Server management includes system configuration, updates, access control and routine operational checks.", benefit: "Keep application environments organised, maintained and easier to troubleshoot." },

        { title: "Monitoring & observability", image: "assets/two.jpg", description: "Monitoring combines metrics, logs and alerts to show how an application and its infrastructure are performing.", benefit: "Spot errors and performance issues earlier and make troubleshooting more informed." }
      ]
    },

    "Hosting & managed cloud": {
      eyebrow: "05 / HOSTING & CLOUD",
      intro: "Select the hosting service you want to understand. Each named option displays a separate visual and explanation.",
      images: [
        { title: "Website hosting", image: "assets/log.jpeg", description: "Website hosting provides the server space and services needed to make a website available online.", benefit: "Give your website a place to run so customers can access it whenever they need it." },

        { title: "Cloud hosting", image: "assets/web6.webp", description: "Cloud hosting uses configurable infrastructure to run websites, databases and applications.", benefit: "Scale resources as traffic, storage and application requirements change." },

        { title: "Domain & DNS setup", image: "assets/one.png", description: "Domain and DNS configuration connects a memorable web address to the correct website and related services.", benefit: "Make it easier for customers to reach your website and business email." },

        { title: "Backups & protection", image: "assets/twooo.jpeg", description: "Backup and security practices help protect website data and prepare for recovery if something goes wrong.", benefit: "Improve resilience with sensible protection, monitoring and recovery planning." },

        { title: "Maintenance & updates", image: "assets/two.jpg", description: "Managed maintenance can include software updates, availability checks, performance reviews and technical fixes.", benefit: "Keep your online presence maintained as your business and technology evolve." }
      ]
    },

    "Branding & creative design": {
      eyebrow: "06 / CREATIVE DESIGN",
      intro: "Choose a creative deliverable by name. The main visual and explanation will change to match your selection.",
      images: [
        { title: "Logo & visual identity", image: "assets/logo-design.jpg", description: "A visual identity combines a logo, colour palette, typography and graphic elements into a recognisable brand.", benefit: "Help customers recognise your business and create a consistent first impression." },
        { title: "Brand guidelines", image: "assets/brand-guidelines.jpg", description: "Brand guidelines explain how logos, colours, fonts and layouts should be used across different materials.", benefit: "Keep your brand consistent across your website, documents and marketing." },
        { title: "Advertising posters", image: "assets/advertising-posters.jpg", description: "Promotional graphics organise a campaign message, offer and supporting visuals into an easy-to-read design.", benefit: "Communicate offers clearly and create professional campaign materials." },
        { title: "Social media creatives", image: "assets/social-media-design.jpg", description: "Social media creatives adapt brand elements into platform-ready posts, banners and promotional formats.", benefit: "Maintain a recognisable and professional presence across social channels." },
        { title: "Website UI design", image: "assets/website-ui.jpg", description: "Website UI design combines layout, typography, colour and imagery to make digital information clear and usable.", benefit: "Help visitors understand your offer, navigate easily and take action." }
      ]
    }
  };
















  const serviceModal = document.getElementById("serviceModal");
  const serviceDialog = serviceModal?.querySelector(".service-modal-dialog");
  const serviceTitle = document.getElementById("serviceModalTitle");
  const serviceEyebrow = document.getElementById("serviceModalEyebrow");
  const serviceIntro = document.getElementById("serviceModalIntro");
  const mainImage = document.getElementById("serviceMainImage");
  const imageCount = document.getElementById("serviceImageCount");
  const thumbnails = document.getElementById("serviceThumbnails");
  const imageTitle = document.getElementById("serviceImageTitle");
  const imageDescription = document.getElementById("serviceImageDescription");
  const imageBenefit = document.getElementById("serviceImageBenefit");
  const modalCta = document.getElementById("serviceModalCta");
  let activeService = null;
  let previousFocus = null;

  function showServiceImage(index) {
    if (!activeService) return;
    const item = activeService.images[index];
    if (!item) return;

    mainImage.src = item.image;
    mainImage.alt = `${activeService.name}: ${item.title}`;
    imageCount.textContent = `${String(index + 1).padStart(2, "0")} / 05`;
    imageTitle.textContent = item.title;
    imageDescription.textContent = item.description;
    imageBenefit.textContent = item.benefit;

    thumbnails.querySelectorAll("button").forEach((button, buttonIndex) => {
      const selected = buttonIndex === index;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function openServiceExplorer(card) {
    const title = card.querySelector("h3")?.textContent.trim();
    const details = serviceDetails[title];
    if (!details || !serviceModal) return;

    activeService = { ...details, name: title };
    previousFocus = document.activeElement;
    serviceTitle.textContent = title;
    serviceEyebrow.textContent = details.eyebrow;
    serviceIntro.textContent = details.intro;
    modalCta.href = "#contact";
    modalCta.dataset.service = title;

    thumbnails.innerHTML = "";
    details.images.forEach((item, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "service-example-option";
      button.textContent = item.title;
      button.setAttribute("aria-label", `Show ${item.title}`);
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => showServiceImage(index));
      thumbnails.appendChild(button);
    });

    showServiceImage(0);
    serviceModal.classList.add("open");
    serviceModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("service-modal-open");
    serviceDialog?.focus();
  }

  function closeServiceExplorer() {
    if (!serviceModal?.classList.contains("open")) return;
    serviceModal.classList.remove("open");
    serviceModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("service-modal-open");
    activeService = null;
    previousFocus?.focus?.();
  }

  document.querySelectorAll("[data-service-detail]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const card = link.closest(".service-card");
      if (card) openServiceExplorer(card);
    });
  });

  serviceModal?.querySelectorAll("[data-close-service]").forEach(element => {
    element.addEventListener("click", closeServiceExplorer);
  });

  document.addEventListener("keydown", event => {
    if (!serviceModal?.classList.contains("open")) return;
    if (event.key === "Escape") closeServiceExplorer();
    if (event.key === "Tab" && serviceDialog) {
      const focusable = [...serviceDialog.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')]
        .filter(element => !element.disabled && element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Carry the selected service into the existing enquiry form.
  modalCta?.addEventListener("click", () => {
    closeServiceExplorer();
    const requested = modalCta.dataset.service;
    if (serviceSelect) {
      const options = [...serviceSelect.options];
      const match = options.find(option => option.text.toLowerCase().includes(requested.toLowerCase().split(" ")[0]));
      if (match) serviceSelect.value = match.value;
    }
  });


})();

// ==========================================
// SKIES ALTAIR — REAL RESOURCE LOADER
// ==========================================

const saLoader = document.getElementById("saLoader");
const saProgress = document.getElementById("saLoaderProgress");
const saPercent = document.getElementById("saLoaderPercent");
const saMessage = document.getElementById("saLoaderMessage");

if (saLoader) {

  const messages = [
    "LOADING WEBSITE RESOURCES",
    "PREPARING VISUAL EXPERIENCES",
    "LOADING IMAGES & GRAPHICS",
    "INITIALISING DIGITAL SYSTEMS",
    "OPTIMISING YOUR EXPERIENCE"
  ];

  let completed = 0;
  let total = 0;
  let finished = false;

  function updateProgress() {

    const percentage = total
      ? Math.round((completed / total) * 100)
      : 0;

    if (saProgress) {
      saProgress.style.width = percentage + "%";
    }

    if (saPercent) {
      saPercent.textContent =
        String(percentage).padStart(2, "0");
    }

    if (saMessage) {
      const index = Math.min(
        messages.length - 1,
        Math.floor(percentage / 20)
      );

      saMessage.textContent = messages[index];
    }
  }

  // Load and decode an image
  function loadImage(source) {

    return new Promise(resolve => {

      const image = new Image();

      const timeout = setTimeout(() => {
        resolve();
      }, 20000);

      function complete() {
        clearTimeout(timeout);
        completed++;
        updateProgress();
        resolve();
      }

      image.onload = async () => {

        try {
          if (image.decode) {
            await image.decode();
          }
        } catch (error) {
          // Continue if decoding is unavailable.
        }

        complete();
      };

      image.onerror = complete;

      image.src = source;

      if (image.complete) {
        complete();
      }
    });
  }

  // Wait for the initial document and browser resources
  async function startLoading() {

    if (document.readyState !== "complete") {

      await new Promise(resolve => {
        window.addEventListener("load", resolve, {
          once: true
        });
      });

    }

    // Wait for website fonts
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    // Collect all website images
    const imageSources = new Set();

    document.querySelectorAll("img").forEach(image => {

      // Force lazy images to load before opening the website
      image.loading = "eager";

      const source = image.currentSrc || image.src;

      if (source) {
        imageSources.add(source);
      }

    });

    // Include images used inside the service explorer
    if (typeof serviceDetails !== "undefined") {

      Object.values(serviceDetails).forEach(service => {

        service.images?.forEach(item => {

          if (item.image) {
            imageSources.add(
              new URL(item.image, document.baseURI).href
            );
          }

        });

      });

    }

    // Collect CSS background images
    document.querySelectorAll("*").forEach(element => {

      const styles = [
        getComputedStyle(element),
        getComputedStyle(element, "::before"),
        getComputedStyle(element, "::after")
      ];

      styles.forEach(style => {

        const background = style.backgroundImage;

        if (!background || background === "none") return;

        const matches = background.matchAll(
          /url\(["']?(.*?)["']?\)/g
        );

        for (const match of matches) {

          if (match[1]) {
            imageSources.add(
              new URL(match[1], document.baseURI).href
            );
          }

        }

      });

    });

    const sources = [...imageSources];

    total = sources.length;
    completed = 0;

    updateProgress();

    // Wait for all collected images to load or fail
    await Promise.all(
      sources.map(source => loadImage(source))
    );

    // Wait for browser rendering
    await new Promise(resolve => {
      requestAnimationFrame(() => {
        requestAnimationFrame(resolve);
      });
    });

    finishLoader();
  }

  function finishLoader() {

    if (finished) return;

    finished = true;

    if (saProgress) {
      saProgress.style.width = "100%";
    }

    if (saPercent) {
      saPercent.textContent = "100";
    }

    if (saMessage) {
      saMessage.textContent = "YOUR EXPERIENCE IS READY";
    }

    setTimeout(() => {

      saLoader.classList.add("is-leaving");

      setTimeout(() => {
        saLoader.remove();
      }, 850);

    }, 500);
  }

  startLoading();

}