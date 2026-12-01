import { motion } from 'framer-motion';
import { Code, Database, Globe, Terminal } from 'lucide-react';

const services = [
  {
    title: 'FULL-STACK JAVA',
    icon: <Terminal className="w-5 h-5 text-[#C85A32]" />,
    desc: 'Robust Java 11 & Spring Boot RESTful microservices, Spring Data JPA persistence, and Maven build pipelines.',
  },
  {
    title: 'PYTHON & DJANGO',
    icon: <Globe className="w-5 h-5 text-[#C85A32]" />,
    desc: 'Web application development with Django MVT, database ORM, dynamic routing, and python backend scripts.',
  },
  {
    title: 'REACT & FRONTEND',
    icon: <Code className="w-5 h-5 text-[#C85A32]" />,
    desc: 'Responsive Single Page Interfaces using React.js, Tailwind CSS, Bootstrap 5, and JavaScript ES6+.',
  },
  {
    title: 'BUSINESS SYSTEMS',
    icon: <Database className="w-5 h-5 text-[#C85A32]" />,
    desc: 'Business Intelligence dashboarding with Power BI, MIS reporting, and e-commerce online business workflows.',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative bg-[#F4EFEA] py-24 border-b border-[#1A1918]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <div className="flex items-center justify-center gap-3">
            <span className="w-6 h-[2px] bg-[#C85A32]" />
            <span className="tracked-subheading text-[#C85A32]">SPECIALIZATIONS</span>
            <span className="w-6 h-[2px] bg-[#C85A32]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1A1918] uppercase tracking-tight">
            CORE TECHNICAL SERVICES
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#1A1918]/15">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="pt-6 sm:pt-0 sm:px-6 first:px-0 space-y-4 text-center sm:text-left group"
            >
              <div className="w-12 h-12 rounded-full border border-[#1A1918]/20 flex items-center justify-center bg-[#EFE9E1] group-hover:bg-[#C85A32] group-hover:text-white transition-all mx-auto sm:mx-0">
                {service.icon}
              </div>
              <h3 className="text-sm font-black tracking-wider text-[#1A1918] uppercase group-hover:text-[#C85A32] transition-colors">
                {service.title}
              </h3>
              <p className="text-xs text-[#52504D] leading-relaxed font-normal">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
