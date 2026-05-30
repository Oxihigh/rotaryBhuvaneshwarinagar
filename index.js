/* ==========================================================================
   Rotary Club of Bangalore Bhuvaneshwari Nagar - Javascript Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // Mobile Navigation Menu Toggle
  // ==========================================================================
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close mobile nav when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // ==========================================================================
  // Sticky Header Scroll Effect
  // ==========================================================================
  const header = document.getElementById('header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });


  // ==========================================================================
  // Statistics Count-Up Animation (using Intersection Observer)
  // ==========================================================================
  const statsSection = document.querySelector('.stats-section');
  const statsNumbers = document.querySelectorAll('.stats-number');
  let animated = false;

  const animateCounters = () => {
    statsNumbers.forEach(number => {
      const target = parseInt(number.getAttribute('data-target'), 10);
      const duration = 2000; // 2 seconds animation
      const startTime = performance.now();

      const updateCounter = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing out quadratic
        const easeProgress = progress * (2 - progress);
        const currentValue = Math.floor(easeProgress * target);

        // Format large numbers (like 800,000)
        if (target >= 100000) {
          number.textContent = currentValue.toLocaleString('en-IN');
        } else if (target >= 1000) {
          number.textContent = currentValue.toLocaleString('en-IN') + '+';
        } else {
          number.textContent = currentValue + (target === 18 ? '+' : '');
        }

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          // Set exact final value
          if (target >= 100000) {
            number.textContent = target.toLocaleString('en-IN');
          } else if (target >= 1000) {
            number.textContent = target.toLocaleString('en-IN') + '+';
          } else {
            number.textContent = target + (target === 18 ? '+' : '');
          }
        }
      };

      requestAnimationFrame(updateCounter);
    });
  };

  if (statsSection && statsNumbers.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animateCounters();
          animated = true;
        }
      });
    }, { threshold: 0.2 });

    observer.observe(statsSection);
  }


  // ==========================================================================
  // Fade-in Elements on Scroll
  // ==========================================================================
  const fadeElements = document.querySelectorAll('.fade-up-element');
  
  if (fadeElements.length > 0) {
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => fadeObserver.observe(el));
  }


  // ==========================================================================
  // Project Portfolio Filter System
  // ==========================================================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        // Fading animation during filter
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
          if (filterValue === 'all' || category === filterValue || 
              (filterValue === 'health' && (category === 'health' || category === 'environment')) ||
              (filterValue === 'environment' && (category === 'health' || category === 'environment'))) {
            card.style.display = 'flex';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        }, 300);
      });
    });
  });


  // ==========================================================================
  // Project Modals (Detailed Stories)
  // ==========================================================================
  const projectsData = {
    sewing: {
      title: "Sewing Machine & Tailoring Drive",
      tag: "Community Welfare",
      image: "assets/images/sewing.png",
      value: "₹70,000",
      beneficiaries: "50+ Underprivileged Women",
      avenue: "Community Service",
      desc: "This flagship project focuses on providing sewing machines along with structured tailoring training to underprivileged women in our surrounding neighborhoods. Led by Community Service Director Rtn. V S Prathivadi, the initiative equips beneficiaries with practical skills to start their own home-based tailoring services. Over the course of a multi-week workshop, participants learn measurement, cutting, pattern design, and sewing techniques, fostering financial independence and self-reliance."
    },
    books: {
      title: "Book & Scholarship Distribution Drive",
      tag: "Vocational / Education",
      image: "assets/images/books.png",
      value: "₹70,000",
      beneficiaries: "300+ Government School Students",
      avenue: "Vocational Service",
      desc: "Conducted at the Kempapura Government School, this initiative supports children from marginalized families. The club distributed grade-appropriate notebooks, writing toolkits, and backpacks to over 300 students. In addition, academic scholarships were awarded to selected meritorious students to cover educational expenses. This project reinforces our club's focus on basic education, literacy, and enhancing the local school infrastructure."
    },
    afforestation: {
      title: "Afforestation & Sapling Plantation",
      tag: "Environmental Protection",
      image: "assets/images/afforestation.png",
      value: "₹30,000",
      beneficiaries: "650+ Neighborhood Residents",
      avenue: "Environmental Service",
      desc: "To counter urban pollution and foster a cleaner green ecosystem, our members, alongside youth volunteers from the Rotaract Club of MS Engineering College, organized this tree plantation drive. We planted over 200 saplings in selected public enclosures, residential layouts, and government facility areas. The club has established a watering and protection plan to ensure the saplings thrive, illustrating our dedication to environmental responsibility."
    },
    aeromun: {
      title: "AERO MUN Model United Nations",
      tag: "Vocational / Youth",
      image: "assets/images/hero.png", // Fallback to hero
      value: "₹1,50,000",
      beneficiaries: "150 College Students",
      avenue: "Youth Service",
      desc: "The AERO MUN Project is a premier Model United Nations conference hosted under the guidance of Youth Service Director Rtn. Prerana. Over 150 students from colleges in Bangalore participated as diplomatic delegates, debating international policy, humanitarian crises, and global resource sharing. The project helps develop critical skills in public speaking, research, negotiation, and teamwork among future leaders, bridging the gap between student life and global leadership."
    },
    autism: {
      title: "Autism Kids Entertainment Day out",
      tag: "Community Welfare",
      image: "assets/images/hero.png", // Fallback to hero
      value: "₹75,000",
      beneficiaries: "350 Specially-abled Children",
      avenue: "Community / DEI",
      desc: "Held at the Jawahar Balabhavan park, this event was curated to bring joy and creative stimulation to children on the autism spectrum. We arranged customized sensory play areas, interactive balloon sculpting, magic acts, and music circles. Supported by 15 collaborating clubs, our volunteers spent the day mentoring and playing with the kids, creating an inclusive and warm atmosphere. Sweets and soft toys were gifted to every child, championing Diversity, Equity, and Inclusion."
    },
    blood: {
      title: "DKMS Swab & Blood Donation Drive",
      tag: "Health & Medical",
      image: "assets/images/hero.png", // Fallback to hero
      value: "₹25,000",
      beneficiaries: "350+ Blood Donors & Stem Cell Registrants",
      avenue: "Health Service",
      desc: "In a powerful medical drive to fight blood cancer and support local clinics, the club hosted a dual DKMS swab collection and voluntary blood donation camp. College youth and residents participated in bone marrow donor registration, while more than 100 donors contributed blood units. The project raises critical awareness for leukemia treatment and supports government hospital blood reserves in Bangalore."
    }
  };

  const projectModal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalImg = document.getElementById('modalImg');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalMetaVal = document.getElementById('modalMetaVal');
  const modalMetaBenef = document.getElementById('modalMetaBenef');
  const modalMetaAvenue = document.getElementById('modalMetaAvenue');
  const modalDesc = document.getElementById('modalDesc');

  const openModal = (projectId) => {
    const data = projectsData[projectId];
    if (!data) return;

    modalImg.src = data.image;
    modalImg.alt = data.title;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalMetaVal.textContent = data.value;
    modalMetaBenef.textContent = data.beneficiaries;
    modalMetaAvenue.textContent = data.avenue;
    modalDesc.textContent = data.desc;

    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop scrolling
  };

  const closeModal = () => {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Enable scrolling
  };

  // Add click listeners to all detail buttons
  const detailButtons = document.querySelectorAll('.project-detail-btn');
  detailButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project-id');
      openModal(projectId);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  // Close modal when clicking outside content
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeModal();
      }
    });
  }

  // ESC key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('active')) {
      closeModal();
    }
  });


  // ==========================================================================
  // Members Directory Search & Pagination
  // ==========================================================================
  const rawMembers = [
    { name: "Dr. Seema R Sharma", id: "12099506", email: "seemumanoj@gmail.com", phone: "+91 99726 78624" },
    { name: "Rtn. Ashwatha Subbarao", id: "11528498", email: "subbaraoashwatha@gmail.com", phone: "+91 96202 06468" },
    { name: "Rtn. Narayanaswamy Thimmappa", id: "10509099", email: "tnswamyub@gmail.com", phone: "+91 91135 37581" },
    { name: "Rtn. Shruthi P S", id: "12003313", email: "shruthi6620@gmail.com", phone: "+91 76187 38537" },
    { name: "Rtn. Venkataramana P V", id: "11575939", email: "venkataramanapv@yahoo.com", phone: "+91 93412 46163" },
    { name: "Rtn. Pradeepa R", id: "12324042", email: "prr4444@gmail.com", phone: "+91 87547 21633" },
    { name: "Rtn. B U Maheshwara Reddy", id: "10926866", email: "maheshwarreddymr3@gmail.com", phone: "+91 63611 63390" },
    { name: "Rtn. Dr. Jayakumar Seetarama", id: "10509102", email: "jaykumar47@gmail.com", phone: "+91 63611 63390" },
    { name: "Rtn. Srinivas M", id: "10509092", email: "srinivaskanagod@gmail.com", phone: "+91 98450 67040" },
    { name: "Rtn. Srinath D N", id: "11167499", email: "dnsris72@gmail.com", phone: "+91 98806 96999" },
    { name: "Rtn. Sethu Balaji Prasad N", id: "10509843", email: "nandurubprasad@yahoo.com", phone: "+91 99450 19001" },
    { name: "Rtn. Jyothi Patil", id: "11840715", email: "jyothi.patil2812@gmail.com", phone: "+91 95381 20393" },
    { name: "Rtn. Vijay Srinivas Prativadi", id: "12369053", email: "vs@prativadi.com", phone: "+91 98860 29632" },
    { name: "Rtn. Uma Jayanth Bharadwaj", id: "10509897", email: "umajb1950@gmail.com", phone: "+91 98450 81086" },
    { name: "Rtn. Jayant S Bharadwaj", id: "11504738", email: "jayanthbharadwaj1949@gmail.com", phone: "+91 98805 51461" },
    { name: "Rtn. Mrs. Usha Bhatt", id: "11166505", email: "ushadhwani21@gmail.com", phone: "+91 99452 12880" },
    { name: "Rtn. Prerana D", id: "11101963", email: "preranadhanapal@gmail.com", phone: "+91 87220 86373" },
    { name: "Rtn. Dr. Srinivasan G V", id: "12247703", email: "vetseenu@gmail.com", phone: "+91 99864 76331" },
    { name: "Rtn. Renuka Heggade", id: "10509889", email: "nidhirheggade@gmail.com", phone: "+91 93412 34170" },
    { name: "Rtn. Jyoti Jain", id: "12100877", email: "jyothivijain@gmail.com", phone: "+91 93419 40425" },
    { name: "Rtn. Jyothi Jayakumar", id: "12296288", email: "jyothijayakumar251@gmail.com", phone: "+91 94480 39201" },
    { name: "Rtn. Vasudeva Kallambella", id: "10509869", email: "vasudevak1963@gmail.com", phone: "+91 94818 07365" },
    { name: "Rtn. Rupesh Kumar", id: "11181715", email: "rupeshkumar74@gmail.com", phone: "+91 93425 73996" }
  ];

  let filteredMembers = [...rawMembers];
  let currentPage = 1;
  const rowsPerPage = 8;

  const tableBody = document.getElementById('membersTableBody');
  const searchInput = document.getElementById('memberSearch');
  const countText = document.getElementById('memberCountText');
  const paginationContainer = document.getElementById('pagination');

  const renderTable = () => {
    if (!tableBody) return;
    tableBody.innerHTML = '';
    
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    const paginatedItems = filteredMembers.slice(startIndex, endIndex);

    if (paginatedItems.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="4" style="text-align: center; padding: 2rem;">No matching members found</td></tr>`;
      return;
    }

    paginatedItems.forEach(member => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td data-label="Member Name"><span class="member-name">${member.name}</span></td>
        <td data-label="Membership ID"><span class="member-id">${member.id}</span></td>
        <td data-label="Email Address"><a href="mailto:${member.email}">${member.email}</a></td>
        <td data-label="Contact Number"><a href="tel:${member.phone.replace(/\s+/g, '')}">${member.phone}</a></td>
      `;
      tableBody.appendChild(row);
    });

    if (countText) {
      countText.textContent = filteredMembers.length;
    }
  };

  const renderPagination = () => {
    if (!paginationContainer) return;
    paginationContainer.innerHTML = '';
    
    const pageCount = Math.ceil(filteredMembers.length / rowsPerPage);
    if (pageCount <= 1) return;

    // Previous Button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        renderTable();
        renderPagination();
      }
    });
    paginationContainer.appendChild(prevBtn);

    // Number Buttons
    for (let i = 1; i <= pageCount; i++) {
      const pageBtn = document.createElement('button');
      pageBtn.className = `page-btn ${currentPage === i ? 'active' : ''}`;
      pageBtn.textContent = i;
      pageBtn.addEventListener('click', () => {
        currentPage = i;
        renderTable();
        renderPagination();
      });
      paginationContainer.appendChild(pageBtn);
    }

    // Next Button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
    nextBtn.disabled = currentPage === pageCount;
    nextBtn.addEventListener('click', () => {
      if (currentPage < pageCount) {
        currentPage++;
        renderTable();
        renderPagination();
      }
    });
    paginationContainer.appendChild(nextBtn);
  };

  // Search filter trigger
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      
      filteredMembers = rawMembers.filter(member => {
        return member.name.toLowerCase().includes(query) || 
               member.id.toLowerCase().includes(query) || 
               member.email.toLowerCase().includes(query);
      });

      currentPage = 1;
      renderTable();
      renderPagination();
    });
  }

  // Initial render of directory
  renderTable();
  renderPagination();

});
