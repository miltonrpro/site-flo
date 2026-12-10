(function () {
      const servicesData = {
        'grandes-formatos': {
          title: 'Porcelanato de Grande Formato',
          desc: 'Assentamento de placas retificadas de 80x80, 90x90, 120x120 cm e grandes lâminas com dupla colagem, ventosas de precisão e espaçadores niveladores.',
          benefit: 'Superfície perfeitamente plana, juntas discretas e continuidade visual entre sala, cozinha e corredores.'
        },
        'meia-esquadria': {
          title: 'Banheiros, Cozinhas e Nichos em Porcelanato',
          desc: 'Fabricação e instalação de nichos em porcelanato, revestimento completo de banheiros e cozinhas com cortes em 45° sem frisos aparentes, ralos lineares e caimento exato.',
          benefit: 'Quinas perfeitas em meia-esquadria, escoamento eficiente e vedação segura contra umidade.'
        },
        'areas-externas': {
          title: 'Escadas, Churrasqueiras e Áreas Externas',
          desc: 'Revestimento de escadas, churrasqueiras, varandas gourmet e bordas de piscina com argamassa AC-III e juntas de dilatação adequadas ao clima do litoral.',
          benefit: 'Alta resistência ao sol, chuva e variação térmica sem deslocamento ou estufamento de peças.'
        },
        'piso-sobre-piso': {
          title: 'Apartamentos Completos e Piso Sobre Piso',
          desc: 'Execução de revestimentos em apartamentos completos ou assentamento de porcelanato diretamente sobre cerâmica firme com argamassa AC-III específica.',
          benefit: 'Obra organizada, menos entulho e cumprimento rigoroso do cronograma previamente agendado.'
        }
      };

      // Dropdown Serviços Desktop
      const menuBtn = document.getElementById('services-menu-btn');
      const dropdown = document.getElementById('services-dropdown');
      const chevron = document.getElementById('services-menu-chevron');

      function closeDropdown() {
        dropdown.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
        chevron.classList.remove('rotate-180');
      }

      menuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isHidden = dropdown.classList.contains('hidden');
        if (isHidden) {
          dropdown.classList.remove('hidden');
          menuBtn.setAttribute('aria-expanded', 'true');
          chevron.classList.add('rotate-180');
        } else {
          closeDropdown();
        }
      });

      document.addEventListener('click', function (e) {
        if (!dropdown.contains(e.target) && e.target !== menuBtn) {
          closeDropdown();
        }
      });

      // Menu Mobile
      const mobileBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');

      mobileBtn.addEventListener('click', function () {
        const isHidden = mobileMenu.classList.contains('hidden');
        mobileMenu.classList.toggle('hidden', !isHidden);
        mobileBtn.setAttribute('aria-expanded', String(isHidden));
      });

      document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
          mobileMenu.classList.add('hidden');
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });

      // Modal de Serviço
      const modal = document.getElementById('service-modal');
      const modalTitle = document.getElementById('modal-title');
      const modalDesc = document.getElementById('modal-desc');
      const modalBenefit = document.getElementById('modal-benefit');
      const modalWhatsapp = document.getElementById('modal-whatsapp-btn');

      function openServiceModal(key) {
        const item = servicesData[key];
        if (!item) return;
        modalTitle.textContent = item.title;
        modalDesc.textContent = item.desc;
        modalBenefit.textContent = item.benefit;
        const msg = encodeURIComponent(
          'Olá! Achei seu site no Google e gostaria de um orçamento para ' + item.title + '.'
        );
        modalWhatsapp.href = 'https://wa.me/5513991664710?text=' + msg;
        modal.classList.remove('hidden');
        closeDropdown();
        mobileMenu.classList.add('hidden');
      }

      function closeServiceModal() {
        modal.classList.add('hidden');
      }

      document.querySelectorAll('[data-service-modal]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openServiceModal(btn.getAttribute('data-service-modal'));
        });
      });

      document.getElementById('modal-close-btn').addEventListener('click', closeServiceModal);
      document.getElementById('modal-cancel-btn').addEventListener('click', closeServiceModal);
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeServiceModal();
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          closeServiceModal();
          closeDropdown();
        }
      });



      // Acordeão FAQ (exclusivo: abrir uma fecha as outras)
      const faqItems = document.querySelectorAll('.faq-item');
      document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          const item = trigger.closest('.faq-item');
          const isOpen = item.getAttribute('data-open') === 'true';
          faqItems.forEach(function (other) {
            other.setAttribute('data-open', 'false');
            other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          });
          item.setAttribute('data-open', String(!isOpen));
          trigger.setAttribute('aria-expanded', String(!isOpen));
        });
      });
    })();
