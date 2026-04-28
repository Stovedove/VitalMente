"use client"

import React, { createContext, useContext, useState, useCallback } from "react"

export type Language = "es" | "en" | "ru"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  es: {
    // Navbar
    "nav.home": "Inicio",
    "nav.what": "¿Qué es?",
    "nav.benefits": "Beneficios",
    "nav.serums": "Sueros",
    "nav.forWhom": "Para quién",
    "nav.howItWorks": "Cómo funciona",
    "nav.testimonials": "Testimonios",
    "nav.contact": "Contacto",
    "nav.cta": "Agenda tu cita",

    // Hero
    "hero.title": "Revitaliza tu mente y cuerpo con Sueroterapia",
    "hero.subtitle": "Tratamientos intravenosos personalizados con vitaminas, minerales y nutrientes para una absorción del 100%",
    "hero.cta1": "Descubre tu suero ideal",
    "hero.cta2": "Pedir Información",

    // What is
    "what.title": "¿Qué es la Sueroterapia?",
    "what.description": "La sueroterapia es un tratamiento médico que consiste en la administración intravenosa de vitaminas, minerales y nutrientes directamente al torrente sanguíneo, logrando una absorción del 100% en comparación con el 20-40% de los suplementos orales.",
    "what.benefit1": "Hidratación inmediata y profunda",
    "what.benefit2": "Aporte directo de vitaminas y minerales",
    "what.benefit3": "Aumento de energía y vitalidad",
    "what.benefit4": "Fortalecimiento del sistema inmunológico",

    // Benefits
    "benefits.title": "Beneficios Generales",
    "benefits.hydration": "Hidratación",
    "benefits.hydration.desc": "Rehidratación celular inmediata y profunda",
    "benefits.energy": "Energía",
    "benefits.energy.desc": "Aumento de vitalidad y reducción de fatiga",
    "benefits.immunity": "Inmunidad",
    "benefits.immunity.desc": "Fortalecimiento del sistema inmunológico",
    "benefits.wellness": "Bienestar Mental",
    "benefits.wellness.desc": "Mejora del estado de ánimo y claridad mental",
    "benefits.recovery": "Recuperación",
    "benefits.recovery.desc": "Aceleración de la recuperación física",
    "benefits.antiaging": "Anti-aging",
    "benefits.antiaging.desc": "Rejuvenecimiento celular y piel radiante",

    // Serums
    "serums.title": "Nuestros Sueros para Distintas Patologías",
    "serums.all": "Todos",
    "serums.hydration": "Hidratación",
    "serums.energy": "Energía",
    "serums.diabetes": "Diabetes",
    "serums.bones": "Salud Ósea",
    "serums.immune": "Inmunológico",
    "serums.beauty": "Belleza",
    "serums.detox": "Detox",
    "serums.sports": "Deportistas",
    "serums.duration": "Duración",
    "serums.price": "Precio",
    "serums.ingredients": "Ingredientes",
    "serums.benefits": "Beneficios",
    "serums.minutes": "minutos",

    // Serum names and details
    "serum.hydra.name": "Suero Hidratación Intensiva",
    "serum.hydra.desc": "Rehidratación celular profunda para combatir la deshidratación severa",
    "serum.hydra.ingredients": "Solución salina, Electrolitos, Vitamina C, Complejo B",
    "serum.hydra.benefits": "Hidratación inmediata, Mejora de la piel, Mayor energía",

    "serum.energy.name": "Suero Energía Vital",
    "serum.energy.desc": "Combate la fatiga crónica y aumenta tu vitalidad diaria",
    "serum.energy.ingredients": "Complejo B12, B6, Magnesio, Taurina, L-Carnitina",
    "serum.energy.benefits": "Energía sostenida, Claridad mental, Mejor rendimiento",

    "serum.diabetes.name": "Suero Control Glucémico",
    "serum.diabetes.desc": "Apoyo metabólico para personas con diabetes tipo 2",
    "serum.diabetes.ingredients": "Ácido Alfa Lipoico, Cromo, Magnesio, Complejo B",
    "serum.diabetes.benefits": "Mejora sensibilidad insulina, Reduce inflamación, Combate fatiga",

    "serum.bones.name": "Suero Fortaleza Ósea",
    "serum.bones.desc": "Fortalecimiento osteoarticular para huesos y articulaciones",
    "serum.bones.ingredients": "Calcio, Vitamina D3, Magnesio, Colágeno, Zinc",
    "serum.bones.benefits": "Fortalece huesos, Regenera cartílago, Reduce dolor articular",

    "serum.immune.name": "Suero Inmunidad Plus",
    "serum.immune.desc": "Refuerzo del sistema inmunológico para una defensa óptima",
    "serum.immune.ingredients": "Vitamina C alta dosis, Zinc, Selenio, Glutatión",
    "serum.immune.benefits": "Defensa contra infecciones, Recuperación rápida, Antioxidante",

    "serum.beauty.name": "Suero Belleza Radiante",
    "serum.beauty.desc": "Rejuvenecimiento celular para una piel luminosa y saludable",
    "serum.beauty.ingredients": "Glutatión, Vitamina C, Biotina, Colágeno, Ácido Hialurónico",
    "serum.beauty.benefits": "Piel luminosa, Reduce arrugas, Cabello y uñas fuertes",

    "serum.detox.name": "Suero Detox Total",
    "serum.detox.desc": "Limpieza profunda y eliminación de toxinas del organismo",
    "serum.detox.ingredients": "Glutatión, N-Acetil Cisteína, Vitamina C, Selenio",
    "serum.detox.benefits": "Elimina toxinas, Mejora función hepática, Mayor energía",

    "serum.sports.name": "Suero Rendimiento Deportivo",
    "serum.sports.desc": "Optimización del rendimiento y recuperación para atletas",
    "serum.sports.ingredients": "Aminoácidos, Electrolitos, Magnesio, B12, L-Carnitina",
    "serum.sports.benefits": "Mayor resistencia, Recuperación rápida, Menos calambres",

    // For whom
    "forWhom.title": "¿Para quién está indicada?",
    "forWhom.subtitle": "La sueroterapia puede beneficiar a diversas personas:",
    "forWhom.fatigue": "Personas con fatiga crónica o estrés",
    "forWhom.dehydration": "Quienes sufren deshidratación frecuente",
    "forWhom.diabetes": "Pacientes con diabetes tipo 2",
    "forWhom.bones": "Personas con problemas óseos o articulares",
    "forWhom.athletes": "Deportistas de alto rendimiento",
    "forWhom.recovery": "En proceso de recuperación post-enfermedad",
    "forWhom.beauty": "Buscando mejorar la apariencia de piel y cabello",
    "forWhom.immune": "Con sistema inmunológico debilitado",

    // Contraindications
    "contra.title": "Contraindicaciones",
    "contra.subtitle": "No está recomendada en los siguientes casos:",
    "contra.kidney": "Problemas renales graves",
    "contra.heart": "Insuficiencia cardíaca",
    "contra.allergies": "Alergias a componentes del suero",
    "contra.pregnancy": "Embarazo (consultar médico)",
    "contra.infections": "Infecciones activas severas",

    // Disclaimer
    "disclaimer.title": "Aviso Importante",
    "disclaimer.text": "La sueroterapia es un complemento médico. No sustituye tratamientos médicos convencionales. Siempre consulta con tu médico antes de iniciar cualquier tratamiento. Los resultados pueden variar según cada persona.",

    // How it works
    "how.title": "Cómo Funciona el Tratamiento",
    "how.step1.title": "Evaluación Médica",
    "how.step1.desc": "Consulta inicial para evaluar tu estado de salud y objetivos",
    "how.step2.title": "Selección del Suero",
    "how.step2.desc": "Personalización del tratamiento según tus necesidades específicas",
    "how.step3.title": "Aplicación",
    "how.step3.desc": "Administración intravenosa en ambiente cómodo (30-60 min)",
    "how.step4.title": "Seguimiento",
    "how.step4.desc": "Monitoreo de resultados y ajuste del plan de tratamiento",

    // Testimonials
    "testimonials.title": "Lo que dicen nuestros pacientes",

    // Contact
    "contact.title": "Pedir Información",
    "contact.subtitle": "Completa el formulario y nos pondremos en contacto contigo",
    "contact.name": "Nombre completo",
    "contact.email": "Correo electrónico",
    "contact.phone": "Teléfono",
    "contact.language": "Idioma preferido",
    "contact.interest": "Patología o interés",
    "contact.message": "Mensaje",
    "contact.submit": "Enviar solicitud",
    "contact.success": "¡Mensaje enviado con éxito! Te contactaremos pronto.",
    "contact.error": "Error al enviar. Por favor, intenta de nuevo.",

    // FAQ
    "faq.title": "Preguntas Frecuentes",
    "faq.q1": "¿Es segura la sueroterapia?",
    "faq.a1": "Sí, cuando es administrada por profesionales médicos calificados y en un ambiente controlado, la sueroterapia es muy segura. Utilizamos productos de alta calidad y seguimos protocolos estrictos.",
    "faq.q2": "¿Cuánto tiempo dura una sesión?",
    "faq.a2": "Una sesión típica dura entre 30 y 60 minutos, dependiendo del tipo de suero y las necesidades del paciente.",
    "faq.q3": "¿Cuántas sesiones necesito?",
    "faq.a3": "Depende de tus objetivos y estado de salud. Algunos pacientes notan beneficios después de una sesión, mientras que otros requieren un plan de tratamiento continuo.",
    "faq.q4": "¿Hay efectos secundarios?",
    "faq.a4": "Los efectos secundarios son raros y generalmente leves, como ligero malestar en el sitio de inyección o sensación de frío. Siempre realizamos una evaluación previa.",
    "faq.q5": "¿Puedo combinar con otros tratamientos?",
    "faq.a5": "En la mayoría de casos sí, pero es importante informar sobre todos los medicamentos y tratamientos que estás recibiendo para evitar interacciones.",
    "faq.q6": "¿Los resultados son inmediatos?",
    "faq.a6": "Muchos pacientes sienten mejoras inmediatas en energía e hidratación. Otros beneficios pueden ser más graduales con sesiones continuas.",
    "faq.q7": "¿Es doloroso el tratamiento?",
    "faq.a7": "El único momento de molestia es la inserción de la aguja, similar a un análisis de sangre. Durante la infusión, puedes relajarte cómodamente.",
    "faq.q8": "¿Necesito preparación previa?",
    "faq.a8": "Recomendamos estar bien hidratado y haber comido algo ligero antes de la sesión. Evita el alcohol 24 horas antes.",
    "faq.q9": "¿La sueroterapia reemplaza los suplementos orales?",
    "faq.a9": "No necesariamente los reemplaza, pero ofrece una absorción mucho más eficiente (100% vs 20-40%). Tu médico te orientará sobre la mejor combinación.",
    "faq.q10": "¿Cuál es el costo del tratamiento?",
    "faq.a10": "Los precios varían según el tipo de suero y las necesidades individuales. Ofrecemos consultas iniciales para darte un presupuesto personalizado.",

    // Footer
    "footer.contact": "Contacto",
    "footer.hours": "Horario de Atención",
    "footer.hoursValue": "Lunes a Viernes: 9:00 - 19:00",
    "footer.saturday": "Sábados: 9:00 - 14:00",
    "footer.rights": "Todos los derechos reservados",
    "footer.address": "Av. Bienestar 123, Ciudad Wellness",
  },
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.what": "What is it?",
    "nav.benefits": "Benefits",
    "nav.serums": "Serums",
    "nav.forWhom": "For whom",
    "nav.howItWorks": "How it works",
    "nav.testimonials": "Testimonials",
    "nav.contact": "Contact",
    "nav.cta": "Book your appointment",

    // Hero
    "hero.title": "Revitalize your mind and body with IV Therapy",
    "hero.subtitle": "Personalized intravenous treatments with vitamins, minerals and nutrients for 100% absorption",
    "hero.cta1": "Discover your ideal serum",
    "hero.cta2": "Request Information",

    // What is
    "what.title": "What is IV Therapy?",
    "what.description": "IV Therapy is a medical treatment that involves the intravenous administration of vitamins, minerals and nutrients directly into the bloodstream, achieving 100% absorption compared to 20-40% of oral supplements.",
    "what.benefit1": "Immediate and deep hydration",
    "what.benefit2": "Direct supply of vitamins and minerals",
    "what.benefit3": "Increased energy and vitality",
    "what.benefit4": "Strengthening of the immune system",

    // Benefits
    "benefits.title": "General Benefits",
    "benefits.hydration": "Hydration",
    "benefits.hydration.desc": "Immediate and deep cellular rehydration",
    "benefits.energy": "Energy",
    "benefits.energy.desc": "Increased vitality and reduced fatigue",
    "benefits.immunity": "Immunity",
    "benefits.immunity.desc": "Strengthening of the immune system",
    "benefits.wellness": "Mental Wellness",
    "benefits.wellness.desc": "Improved mood and mental clarity",
    "benefits.recovery": "Recovery",
    "benefits.recovery.desc": "Acceleration of physical recovery",
    "benefits.antiaging": "Anti-aging",
    "benefits.antiaging.desc": "Cellular rejuvenation and radiant skin",

    // Serums
    "serums.title": "Our Serums for Different Conditions",
    "serums.all": "All",
    "serums.hydration": "Hydration",
    "serums.energy": "Energy",
    "serums.diabetes": "Diabetes",
    "serums.bones": "Bone Health",
    "serums.immune": "Immune",
    "serums.beauty": "Beauty",
    "serums.detox": "Detox",
    "serums.sports": "Athletes",
    "serums.duration": "Duration",
    "serums.price": "Price",
    "serums.ingredients": "Ingredients",
    "serums.benefits": "Benefits",
    "serums.minutes": "minutes",

    // Serum names and details
    "serum.hydra.name": "Intensive Hydration Serum",
    "serum.hydra.desc": "Deep cellular rehydration to combat severe dehydration",
    "serum.hydra.ingredients": "Saline solution, Electrolytes, Vitamin C, B Complex",
    "serum.hydra.benefits": "Immediate hydration, Skin improvement, More energy",

    "serum.energy.name": "Vital Energy Serum",
    "serum.energy.desc": "Combat chronic fatigue and increase your daily vitality",
    "serum.energy.ingredients": "B12 Complex, B6, Magnesium, Taurine, L-Carnitine",
    "serum.energy.benefits": "Sustained energy, Mental clarity, Better performance",

    "serum.diabetes.name": "Glycemic Control Serum",
    "serum.diabetes.desc": "Metabolic support for people with type 2 diabetes",
    "serum.diabetes.ingredients": "Alpha Lipoic Acid, Chromium, Magnesium, B Complex",
    "serum.diabetes.benefits": "Improves insulin sensitivity, Reduces inflammation, Fights fatigue",

    "serum.bones.name": "Bone Strength Serum",
    "serum.bones.desc": "Osteoarticular strengthening for bones and joints",
    "serum.bones.ingredients": "Calcium, Vitamin D3, Magnesium, Collagen, Zinc",
    "serum.bones.benefits": "Strengthens bones, Regenerates cartilage, Reduces joint pain",

    "serum.immune.name": "Immunity Plus Serum",
    "serum.immune.desc": "Immune system boost for optimal defense",
    "serum.immune.ingredients": "High dose Vitamin C, Zinc, Selenium, Glutathione",
    "serum.immune.benefits": "Defense against infections, Quick recovery, Antioxidant",

    "serum.beauty.name": "Radiant Beauty Serum",
    "serum.beauty.desc": "Cellular rejuvenation for luminous and healthy skin",
    "serum.beauty.ingredients": "Glutathione, Vitamin C, Biotin, Collagen, Hyaluronic Acid",
    "serum.beauty.benefits": "Luminous skin, Reduces wrinkles, Strong hair and nails",

    "serum.detox.name": "Total Detox Serum",
    "serum.detox.desc": "Deep cleansing and elimination of toxins from the body",
    "serum.detox.ingredients": "Glutathione, N-Acetyl Cysteine, Vitamin C, Selenium",
    "serum.detox.benefits": "Eliminates toxins, Improves liver function, More energy",

    "serum.sports.name": "Sports Performance Serum",
    "serum.sports.desc": "Performance optimization and recovery for athletes",
    "serum.sports.ingredients": "Amino acids, Electrolytes, Magnesium, B12, L-Carnitine",
    "serum.sports.benefits": "Greater endurance, Quick recovery, Less cramping",

    // For whom
    "forWhom.title": "Who is it for?",
    "forWhom.subtitle": "IV Therapy can benefit various people:",
    "forWhom.fatigue": "People with chronic fatigue or stress",
    "forWhom.dehydration": "Those suffering from frequent dehydration",
    "forWhom.diabetes": "Patients with type 2 diabetes",
    "forWhom.bones": "People with bone or joint problems",
    "forWhom.athletes": "High performance athletes",
    "forWhom.recovery": "In post-illness recovery process",
    "forWhom.beauty": "Looking to improve skin and hair appearance",
    "forWhom.immune": "With weakened immune system",

    // Contraindications
    "contra.title": "Contraindications",
    "contra.subtitle": "Not recommended in the following cases:",
    "contra.kidney": "Severe kidney problems",
    "contra.heart": "Heart failure",
    "contra.allergies": "Allergies to serum components",
    "contra.pregnancy": "Pregnancy (consult doctor)",
    "contra.infections": "Severe active infections",

    // Disclaimer
    "disclaimer.title": "Important Notice",
    "disclaimer.text": "IV Therapy is a medical complement. It does not replace conventional medical treatments. Always consult your doctor before starting any treatment. Results may vary from person to person.",

    // How it works
    "how.title": "How the Treatment Works",
    "how.step1.title": "Medical Evaluation",
    "how.step1.desc": "Initial consultation to assess your health status and goals",
    "how.step2.title": "Serum Selection",
    "how.step2.desc": "Customization of treatment according to your specific needs",
    "how.step3.title": "Application",
    "how.step3.desc": "Intravenous administration in comfortable environment (30-60 min)",
    "how.step4.title": "Follow-up",
    "how.step4.desc": "Monitoring results and adjusting treatment plan",

    // Testimonials
    "testimonials.title": "What our patients say",

    // Contact
    "contact.title": "Request Information",
    "contact.subtitle": "Fill out the form and we will contact you",
    "contact.name": "Full name",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.language": "Preferred language",
    "contact.interest": "Condition or interest",
    "contact.message": "Message",
    "contact.submit": "Send request",
    "contact.success": "Message sent successfully! We will contact you soon.",
    "contact.error": "Error sending. Please try again.",

    // FAQ
    "faq.title": "Frequently Asked Questions",
    "faq.q1": "Is IV therapy safe?",
    "faq.a1": "Yes, when administered by qualified medical professionals in a controlled environment, IV therapy is very safe. We use high-quality products and follow strict protocols.",
    "faq.q2": "How long does a session last?",
    "faq.a2": "A typical session lasts between 30 and 60 minutes, depending on the type of serum and patient needs.",
    "faq.q3": "How many sessions do I need?",
    "faq.a3": "It depends on your goals and health status. Some patients notice benefits after one session, while others require an ongoing treatment plan.",
    "faq.q4": "Are there side effects?",
    "faq.a4": "Side effects are rare and generally mild, such as slight discomfort at the injection site or feeling cold. We always perform a prior evaluation.",
    "faq.q5": "Can I combine with other treatments?",
    "faq.a5": "In most cases yes, but it is important to report all medications and treatments you are receiving to avoid interactions.",
    "faq.q6": "Are the results immediate?",
    "faq.a6": "Many patients feel immediate improvements in energy and hydration. Other benefits may be more gradual with continued sessions.",
    "faq.q7": "Is the treatment painful?",
    "faq.a7": "The only moment of discomfort is needle insertion, similar to a blood test. During infusion, you can relax comfortably.",
    "faq.q8": "Do I need prior preparation?",
    "faq.a8": "We recommend being well hydrated and having eaten something light before the session. Avoid alcohol 24 hours before.",
    "faq.q9": "Does IV therapy replace oral supplements?",
    "faq.a9": "Not necessarily, but it offers much more efficient absorption (100% vs 20-40%). Your doctor will guide you on the best combination.",
    "faq.q10": "What is the cost of treatment?",
    "faq.a10": "Prices vary depending on the type of serum and individual needs. We offer initial consultations to give you a personalized quote.",

    // Footer
    "footer.contact": "Contact",
    "footer.hours": "Opening Hours",
    "footer.hoursValue": "Monday to Friday: 9:00 AM - 7:00 PM",
    "footer.saturday": "Saturdays: 9:00 AM - 2:00 PM",
    "footer.rights": "All rights reserved",
    "footer.address": "123 Wellness Ave, Wellness City",
  },
  ru: {
    // Navbar
    "nav.home": "Главная",
    "nav.what": "Что это?",
    "nav.benefits": "Преимущества",
    "nav.serums": "Сыворотки",
    "nav.forWhom": "Для кого",
    "nav.howItWorks": "Как это работает",
    "nav.testimonials": "Отзывы",
    "nav.contact": "Контакт",
    "nav.cta": "Записаться",

    // Hero
    "hero.title": "Оживите свой разум и тело с помощью Сывороточной терапии",
    "hero.subtitle": "Персонализированные внутривенные процедуры с витаминами, минералами и питательными веществами для 100% усвоения",
    "hero.cta1": "Найдите свою идеальную сыворотку",
    "hero.cta2": "Запросить информацию",

    // What is
    "what.title": "Что такое Сывороточная терапия?",
    "what.description": "Сывороточная терапия — это медицинское лечение, которое включает внутривенное введение витаминов, минералов и питательных веществ непосредственно в кровоток, достигая 100% усвоения по сравнению с 20-40% при приеме пероральных добавок.",
    "what.benefit1": "Немедленное и глубокое увлажнение",
    "what.benefit2": "Прямое поступление витаминов и минералов",
    "what.benefit3": "Повышение энергии и жизненных сил",
    "what.benefit4": "Укрепление иммунной системы",

    // Benefits
    "benefits.title": "Общие преимущества",
    "benefits.hydration": "Увлажнение",
    "benefits.hydration.desc": "Немедленная и глубокая клеточная регидратация",
    "benefits.energy": "Энергия",
    "benefits.energy.desc": "Повышение жизненных сил и снижение усталости",
    "benefits.immunity": "Иммунитет",
    "benefits.immunity.desc": "Укрепление иммунной системы",
    "benefits.wellness": "Психическое здоровье",
    "benefits.wellness.desc": "Улучшение настроения и ясности ума",
    "benefits.recovery": "Восстановление",
    "benefits.recovery.desc": "Ускорение физического восстановления",
    "benefits.antiaging": "Анти-эйджинг",
    "benefits.antiaging.desc": "Клеточное омоложение и сияющая кожа",

    // Serums
    "serums.title": "Наши сыворотки для различных состояний",
    "serums.all": "Все",
    "serums.hydration": "Увлажнение",
    "serums.energy": "Энергия",
    "serums.diabetes": "Диабет",
    "serums.bones": "Здоровье костей",
    "serums.immune": "Иммунитет",
    "serums.beauty": "Красота",
    "serums.detox": "Детокс",
    "serums.sports": "Спортсмены",
    "serums.duration": "Длительность",
    "serums.price": "Цена",
    "serums.ingredients": "Ингредиенты",
    "serums.benefits": "Преимущества",
    "serums.minutes": "минут",

    // Serum names and details
    "serum.hydra.name": "Сыворотка интенсивного увлажнения",
    "serum.hydra.desc": "Глубокая клеточная регидратация для борьбы с сильным обезвоживанием",
    "serum.hydra.ingredients": "Физраствор, Электролиты, Витамин C, Комплекс B",
    "serum.hydra.benefits": "Немедленное увлажнение, Улучшение кожи, Больше энергии",

    "serum.energy.name": "Сыворотка жизненной энергии",
    "serum.energy.desc": "Борьба с хронической усталостью и повышение ежедневной жизненной силы",
    "serum.energy.ingredients": "Комплекс B12, B6, Магний, Таурин, L-Карнитин",
    "serum.energy.benefits": "Устойчивая энергия, Ясность ума, Лучшая производительность",

    "serum.diabetes.name": "Сыворотка контроля гликемии",
    "serum.diabetes.desc": "Метаболическая поддержка для людей с диабетом 2 типа",
    "serum.diabetes.ingredients": "Альфа-липоевая кислота, Хром, Магний, Комплекс B",
    "serum.diabetes.benefits": "Улучшает чувствительность к инсулину, Снижает воспаление, Борется с усталостью",

    "serum.bones.name": "Сыворотка для укрепления костей",
    "serum.bones.desc": "Остеоартикулярное укрепление для костей и суставов",
    "serum.bones.ingredients": "Кальций, Витамин D3, Магний, Коллаген, Цинк",
    "serum.bones.benefits": "Укрепляет кости, Регенерирует хрящ, Уменьшает боль в суставах",

    "serum.immune.name": "Сыворотка Иммунитет Плюс",
    "serum.immune.desc": "Укрепление иммунной системы для оптимальной защиты",
    "serum.immune.ingredients": "Высокая доза витамина C, Цинк, Селен, Глутатион",
    "serum.immune.benefits": "Защита от инфекций, Быстрое восстановление, Антиоксидант",

    "serum.beauty.name": "Сыворотка сияющей красоты",
    "serum.beauty.desc": "Клеточное омоложение для светящейся и здоровой кожи",
    "serum.beauty.ingredients": "Глутатион, Витамин C, Биотин, Коллаген, Гиалуроновая кислота",
    "serum.beauty.benefits": "Сияющая кожа, Уменьшает морщины, Крепкие волосы и ногти",

    "serum.detox.name": "Сыворотка полного детокса",
    "serum.detox.desc": "Глубокое очищение и выведение токсинов из организма",
    "serum.detox.ingredients": "Глутатион, N-ацетилцистеин, Витамин C, Селен",
    "serum.detox.benefits": "Выводит токсины, Улучшает функцию печени, Больше энергии",

    "serum.sports.name": "Сыворотка спортивной эффективности",
    "serum.sports.desc": "Оптимизация производительности и восстановления для спортсменов",
    "serum.sports.ingredients": "Аминокислоты, Электролиты, Магний, B12, L-Карнитин",
    "serum.sports.benefits": "Большая выносливость, Быстрое восстановление, Меньше судорог",

    // For whom
    "forWhom.title": "Для кого это?",
    "forWhom.subtitle": "Сывороточная терапия может принести пользу различным людям:",
    "forWhom.fatigue": "Люди с хронической усталостью или стрессом",
    "forWhom.dehydration": "Страдающие частым обезвоживанием",
    "forWhom.diabetes": "Пациенты с диабетом 2 типа",
    "forWhom.bones": "Люди с проблемами костей или суставов",
    "forWhom.athletes": "Спортсмены высокого уровня",
    "forWhom.recovery": "В процессе восстановления после болезни",
    "forWhom.beauty": "Желающие улучшить внешний вид кожи и волос",
    "forWhom.immune": "С ослабленной иммунной системой",

    // Contraindications
    "contra.title": "Противопоказания",
    "contra.subtitle": "Не рекомендуется в следующих случаях:",
    "contra.kidney": "Тяжелые проблемы с почками",
    "contra.heart": "Сердечная недостаточность",
    "contra.allergies": "Аллергия на компоненты сыворотки",
    "contra.pregnancy": "Беременность (консультация врача)",
    "contra.infections": "Тяжелые активные инфекции",

    // Disclaimer
    "disclaimer.title": "Важное уведомление",
    "disclaimer.text": "Сывороточная терапия является медицинским дополнением. Она не заменяет традиционное медицинское лечение. Всегда консультируйтесь с врачом перед началом любого лечения. Результаты могут варьироваться от человека к человеку.",

    // How it works
    "how.title": "Как работает лечение",
    "how.step1.title": "Медицинская оценка",
    "how.step1.desc": "Первичная консультация для оценки состояния здоровья и целей",
    "how.step2.title": "Выбор сыворотки",
    "how.step2.desc": "Персонализация лечения в соответствии с вашими потребностями",
    "how.step3.title": "Применение",
    "how.step3.desc": "Внутривенное введение в комфортной обстановке (30-60 мин)",
    "how.step4.title": "Наблюдение",
    "how.step4.desc": "Мониторинг результатов и корректировка плана лечения",

    // Testimonials
    "testimonials.title": "Что говорят наши пациенты",

    // Contact
    "contact.title": "Запросить информацию",
    "contact.subtitle": "Заполните форму, и мы свяжемся с вами",
    "contact.name": "Полное имя",
    "contact.email": "Электронная почта",
    "contact.phone": "Телефон",
    "contact.language": "Предпочтительный язык",
    "contact.interest": "Состояние или интерес",
    "contact.message": "Сообщение",
    "contact.submit": "Отправить запрос",
    "contact.success": "Сообщение успешно отправлено! Мы скоро свяжемся с вами.",
    "contact.error": "Ошибка отправки. Пожалуйста, попробуйте снова.",

    // FAQ
    "faq.title": "Часто задаваемые вопросы",
    "faq.q1": "Безопасна ли сывороточная терапия?",
    "faq.a1": "Да, при проведении квалифицированными медицинскими специалистами в контролируемой среде сывороточная терапия очень безопасна. Мы используем высококачественные продукты и следуем строгим протоколам.",
    "faq.q2": "Сколько длится сеанс?",
    "faq.a2": "Типичный сеанс длится от 30 до 60 минут, в зависимости от типа сыворотки и потребностей пациента.",
    "faq.q3": "Сколько сеансов мне нужно?",
    "faq.a3": "Это зависит от ваших целей и состояния здоровья. Некоторые пациенты замечают улучшения после одного сеанса, другим требуется постоянный план лечения.",
    "faq.q4": "Есть ли побочные эффекты?",
    "faq.a4": "Побочные эффекты редки и обычно незначительны, такие как легкий дискомфорт в месте инъекции или ощущение холода. Мы всегда проводим предварительную оценку.",
    "faq.q5": "Можно ли сочетать с другими процедурами?",
    "faq.a5": "В большинстве случаев да, но важно сообщить обо всех принимаемых лекарствах и процедурах, чтобы избежать взаимодействий.",
    "faq.q6": "Результаты видны сразу?",
    "faq.a6": "Многие пациенты ощущают немедленное улучшение энергии и увлажнения. Другие преимущества могут быть более постепенными при продолжении сеансов.",
    "faq.q7": "Болезненна ли процедура?",
    "faq.a7": "Единственный момент дискомфорта — введение иглы, похоже на анализ крови. Во время инфузии вы можете расслабиться.",
    "faq.q8": "Нужна ли предварительная подготовка?",
    "faq.a8": "Мы рекомендуем быть хорошо увлажненным и съесть что-то легкое перед сеансом. Избегайте алкоголя за 24 часа до процедуры.",
    "faq.q9": "Заменяет ли терапия пероральные добавки?",
    "faq.a9": "Не обязательно, но она обеспечивает гораздо более эффективное усвоение (100% против 20-40%). Ваш врач подскажет лучшую комбинацию.",
    "faq.q10": "Какова стоимость лечения?",
    "faq.a10": "Цены варьируются в зависимости от типа сыворотки и индивидуальных потребностей. Мы предлагаем первичные консультации для персонализированного расчета.",

    // Footer
    "footer.contact": "Контакт",
    "footer.hours": "Часы работы",
    "footer.hoursValue": "Понедельник - Пятница: 9:00 - 19:00",
    "footer.saturday": "Суббота: 9:00 - 14:00",
    "footer.rights": "Все права защищены",
    "footer.address": "ул. Благополучия 123, Город Велнес",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("es")

  const t = useCallback(
    (key: string) => {
      return translations[language][key] || key
    },
    [language]
  )

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
