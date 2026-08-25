import { Service, signal } from '@angular/core';

@Service()
export class Language {
  language = signal<'en' | 'fr'>('fr');

  translations = {
    en: {
        navbar: {
            about: 'About',
            skills: 'Skills',
            projects: 'Projects',
            experience: 'Experience',
            education: 'Education',
            contact: 'Contact',
},      hero:{
            downloadCv: 'Download CV',
        },
      about: {
        title: 'About Me',
        description:
          'Curious and adaptable, I enjoy learning through hands-on projects and taking on new technical challenges. I have worked on web applications using technologies such as Java, Spring Boot, Angular, Lit/TypeScript, Python, and databases, across both front-end and back-end development.',
        focus:
          'I am currently continuing to strengthen my skills in Java, Spring Boot, and Angular, with a particular interest in full-stack development, data-oriented applications, and service integration.',
      },

      skills: {
        title: 'Skills',
        hint: 'Click a skill to see where I’ve used it.',
        use: 'Used in:',

        usages: {
          angularPortfolio: 'Angular Portfolio',
          agediFrontend: 'Front-end Development – AGEDI Internship',
          agediBackend: 'Back-end Development – AGEDI Internship',
          agediInternship: 'AGEDI Internship',
          androidExam: 'Android Exam Application',
          healthDataProject: 'Health Data Study Project',
          sqlNoSql: 'SQL to NoSQL Database Migration',
          dataWarehouse: 'Data Warehouse and Dashboards',
          webmaster: 'Webmaster / Web Integrator',
        },
      },

      projects: {
        title: 'Projects',
        github: 'View on GitHub',

        items: {
          examApplication: {
            title: 'Android Exam Application',
            description:
              'An Android exam application developed in Java.',
          },

          angularPortfolio: {
            title: 'Angular Portfolio',
            description:
              'My personal portfolio developed with Angular, TypeScript, and SCSS.',
          },

          sqlNoSql: {
            title: 'SQL to NoSQL Database Migration',
            description:
              'Migration from PostgreSQL to MongoDB using joins, materialized views, and aggregation pipelines.',
          },

          dataWarehouse: {
            title: 'Mini Data Warehouse and Power BI Dashboards',
            description:
              'Star-schema modeling, SQL ETL, analytical views, and decision-making KPIs using PostgreSQL and Power BI.',
          },
        },
      },

      experience: {
        title: 'Experience',
        current: 'Current',

        items: {
          studyProject: {
            company: 'IUT Clermont Auvergne',
            role:
              'Additional Study Project – Full-Stack Web Application Development',
            description:
              'Design of a health data visualization dashboard: data preparation with Python/Pandas, development of a REST API with Flask, and creation of an Angular interface with interactive charts.',
          },

          agediInternship: {
            company: 'AGEDI',
            role: 'Software Developer Intern',
            description:
              'Development of conversation tracking features, automation of human corrections within the ETL/RAG pipeline, and implementation of a conversation satisfaction system across the front-end and back-end of Proxima.BOT.',
          },

          webmaster: {
            company:
              'Asa Pezeshki Novin Exir Medical Equipment Company – Iran',
            role: 'Webmaster / Web Integrator',
            description:
              'Management and maintenance of the company website: integration of new products, creation and updating of HTML/CSS pages, simple JavaScript adaptations, content maintenance, and correction of display issues.',
          },

          universityInternship: {
            company: 'Alzahra University – Iran',
            role: 'IT Intern',
            description:
              'User support and training, preparation of PDF user guides, IT maintenance, and first-level network assistance.',
          },
        },
      },

      education: {
        title: 'Education',

        items: {
            butDataScience: {
                degree: 'BUT in Data Science',
                school: 'IUT Aurillac, Clermont Auvergne University',
    },

            masterEmbeddedSystems: {
                degree: 'Master 1 in Embedded Systems for Signal, Image and Sound Processing',
                school: 'Clermont Auvergne University',
    },

            softwareEngineering: {
                degree: 'Bachelor’s Degree in Software Engineering',
                school: 'Alzahra University – Tehran, Iran',
    },
  },
},

      contact: {
        title: 'Contact',
        connect: "Let's connect",

        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send Message',

        myEmail: 'My email',
        linkedin: 'View my LinkedIn',
        github: 'View my GitHub',

        nameError: 'Name is required.',
        emailError: 'Please enter a valid email address.',
        messageError: 'Message must contain at least 10 characters.',
        sending: 'Sending...',
        sendError: 'Something went wrong. Please try again.',
        success: 'Thank you! Your message has been received.',
      },
    },

    fr: {
        navbar: {
            about: 'À propos',
            skills: 'Compétences',
            projects: 'Projets',
            experience: 'Expérience',
            education: 'Formation',
            contact: 'Contact',
},
        hero:{
            downloadCv: 'Télécharger mon CV',
        },
            
      about: {
        title: 'À propos de moi',
        description:
          'Curieuse et polyvalente, j’aime apprendre à travers des projets concrets et relever de nouveaux défis techniques. J’ai eu l’occasion de travailler sur des applications web en utilisant notamment Java, Spring Boot, Angular, Lit/TypeScript, Python et des bases de données, aussi bien côté front-end que back-end.',
        focus:
          'Je continue aujourd’hui à approfondir mes compétences en Java, Spring Boot et Angular, avec un intérêt particulier pour le développement full-stack, les applications orientées données et l’intégration de services.',
      },

      skills: {
        title: 'Compétences',
        hint: 'Cliquez sur une compétence pour voir où je l’ai utilisée.',
        use: 'Utilisé dans :',

        usages: {
          angularPortfolio: 'Portfolio Angular',
          agediFrontend: 'Développement front-end – Stage chez AGEDI',
          agediBackend: 'Développement back-end – API – Stage chez AGEDI',
          agediInternship: 'Stage chez AGEDI',
          androidExam: "Application Android d'examen",
          healthDataProject: 'Projet d’étude sur les données de santé',
          sqlNoSql: 'Migration de base de données SQL vers NoSQL',
          dataWarehouse: 'Data warehouse et tableaux de bord',
          webmaster: 'Webmaster / Intégratrice Web',
        },
      },

      projects: {
        title: 'Projets',
        github: 'Voir sur GitHub',

        items: {
          examApplication: {
            title: "Application Android d'examen",
            description:
              'Application Android d’examen développée en Java.',
          },

          angularPortfolio: {
            title: 'Portfolio Angular',
            description:
              'Mon portfolio personnel développé avec Angular, TypeScript et SCSS.',
          },

          sqlNoSql: {
            title: 'Migration de base de données SQL vers NoSQL',
            description:
              'Migration de PostgreSQL vers MongoDB avec jointures, vues matérialisées et pipelines d’agrégation.',
          },

          dataWarehouse: {
            title:
              'Conception d’un mini data warehouse et de tableaux de bord Power BI',
            description:
              'Modélisation en étoile, ETL SQL, vues analytiques et indicateurs décisionnels avec PostgreSQL et Power BI.',
          },
        },
      },

      experience: {
        title: 'Expérience',
        current: 'En cours',

        items: {
          studyProject: {
            company: 'IUT Clermont Auvergne',
            role:
              'Projet d’étude complémentaire – Développement d’une application web full-stack',
            description:
              'Conception d’un tableau de bord de visualisation de données de santé : préparation des données avec Python/Pandas, développement d’une API REST avec Flask et création d’une interface Angular avec des graphiques interactifs.',
          },

          agediInternship: {
            company: 'AGEDI',
            role: 'Stagiaire en développement logiciel',
            description:
              'Développement de fonctionnalités de suivi des conversations, automatisation de l’intégration des corrections humaines dans la chaîne ETL/RAG et mise en place d’un système de satisfaction des conversations côté front-end et back-end de Proxima.BOT.',
          },

          webmaster: {
            company:
              'Entreprise de matériel médical Asa Pezeshki Novin Exir – Iran',
            role: 'Webmaster / Intégratrice Web',
            description:
              'Gestion et maintenance du site web de l’entreprise : intégration de nouveaux produits, création et mise à jour de pages en HTML/CSS, adaptations simples en JavaScript, maintenance du contenu et correction de problèmes d’affichage.',
          },

          universityInternship: {
            company: 'Université Alzahra – Iran',
            role: 'Stagiaire en informatique',
            description:
              'Support et formation des utilisateurs, rédaction de guides utilisateurs au format PDF, maintenance informatique et assistance réseau de premier niveau.',
          },
        },
      },

      education: {
        title: 'Formation',

        items: {
            butDataScience: {
                degree: 'BUT Science des Données',
                school: 'IUT d’Aurillac, Université Clermont Auvergne',
    },

            masterEmbeddedSystems: {
                degree: 'Master 1 Systèmes Embarqués pour le Traitement du Signal, des Images et du Son',
                school: 'Université Clermont Auvergne',
    },

            softwareEngineering: {
                degree: 'Licence (Bac+4) en Génie informatique – logiciel',
                school: 'Université Alzahra – Téhéran, Iran',
    },
  },
},

      contact: {
        title: 'Contact',
        connect: 'Restons en contact',

        name: 'Nom',
        email: 'E-mail',
        message: 'Message',
        send: 'Envoyer',

        myEmail: 'Mon e-mail',
        linkedin: 'Voir mon LinkedIn',
        github: 'Voir mon GitHub',

        nameError: 'Le nom est obligatoire.',
        emailError: 'Veuillez saisir une adresse e-mail valide.',
        messageError:
          'Le message doit contenir au moins 10 caractères.',
        sending: 'Envoi en cours...',
        sendError: 'Une erreur est survenue. Veuillez réessayer.',
        success: 'Merci ! Votre message a bien été pris en compte.',
      },
    },
  };

  toggleLanguage() {
    this.language.update(
      current => (current === 'en' ? 'fr' : 'en')
    );
  }

  get text() {
    return this.translations[this.language()];
  }
}