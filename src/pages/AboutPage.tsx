import React from 'react';
import { 
  GraduationCap, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Users, 
  Sparkles, 
  Lock, 
  Clock, 
  BookOpen, 
  HeartHandshake, 
  Building2, 
  Globe2, 
  Scale, 
  ArrowRight,
  MessageCircle,
  TrendingUp,
  Compass,
  Palette
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

interface AboutPageProps {
  onOpenFindTutor: () => void;
  onOpenContact: () => void;
  onOpenDesignSystem: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onOpenFindTutor,
  onOpenContact,
  onOpenDesignSystem
}) => {
  const leadershipMilestones = [
    { number: '850+', label: 'Verified Faculty & Mentors', desc: 'Subject instructors holding Master’s and PhD degrees from top universities.' },
    { number: '50+', label: 'Academic Disciplines', desc: 'Comprehensive coverage from STEM and Computer Science to Nursing and Business.' },
    { number: '98.4%', label: 'Student Satisfaction', desc: 'Students reporting greater concept mastery and higher exam confidence.' },
    { number: '24/7', label: 'Continuous Availability', desc: 'Flexible 1-on-1 virtual classrooms accommodating all international schedules.' }
  ];

  const vettingSteps = [
    {
      step: '01',
      title: 'Academic Credentials Verification',
      desc: 'Every candidate undergoes direct verification of their Master\'s or PhD degrees, transcripts, and faculty appointments.',
      icon: GraduationCap
    },
    {
      step: '02',
      title: 'Pedagogical Interview & Live Teaching Demo',
      desc: 'Applicants conduct a live interactive demonstration session evaluated for clear conceptual breakdown, patience, and student engagement.',
      icon: Clock
    },
    {
      step: '03',
      title: 'Subject Mastery & Problem Solving Review',
      desc: 'Tutors pass rigorous syllabus-specific testing across multivariable calculus, organic chemistry, algorithms, and clinical cases.',
      icon: ShieldCheck
    },
    {
      step: '04',
      title: 'Ongoing Quality Audits & Student Feedback',
      desc: 'Only educators maintaining a 4.9+ student rating remain active. Regular pedagogical check-ins ensure top-tier guidance.',
      icon: Award
    }
  ];

  const corePillars = [
    {
      title: 'Personalized 1-on-1 Mentorship',
      desc: 'Every student learns differently. Our tutors adapt explanations to your learning style, pacing, and syllabus.',
      icon: Compass
    },
    {
      title: 'Strict Academic Integrity',
      desc: 'We foster authentic comprehension and self-directed problem-solving skills rather than shortcuts.',
      icon: Scale
    },
    {
      title: '256-Bit Encrypted Virtual Classrooms',
      desc: 'Private, secure video rooms with interactive whiteboards, screen sharing, and saved session archives.',
      icon: Lock
    },
    {
      title: 'Flexible On-Demand Scheduling',
      desc: 'Book instant sessions before midterms or set up recurring weekly mentoring around your job and classes.',
      icon: Clock
    },
    {
      title: 'Dedicated Academic Coordinators',
      desc: 'Our support team is available 24/7 to match you with the right specialist and assist with any scheduling needs.',
      icon: HeartHandshake
    },
    {
      title: 'Transparent, Fair Hourly Rates',
      desc: 'No hidden subscription lock-ins or surprise fees. You only pay for the tutoring time you book.',
      icon: Sparkles
    }
  ];

  return (
    <div className="bg-white text-slate-900 animate-in fade-in duration-200">
      
      {/* 1. About Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white overflow-hidden">
        <div className="absolute top-10 right-10 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-blue-500/15 border border-blue-500/30 text-blue-300 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>About Online Tutors Assist</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-['Plus_Jakarta_Sans',sans-serif]">
              Empowering Students With{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-300">
                Personalized Mentorship
              </span>{' '}
              & Conceptual Mastery
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed">
              Online Tutors Assist is a premier academic support platform connecting undergraduate, graduate, and high school students with verified subject educators for 1-on-1 tutoring, homework guidance, and exam preparation.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <button
                onClick={onOpenFindTutor}
                className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-600/30 transition flex items-center space-x-2 cursor-pointer"
              >
                <span>Find Your Tutor Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenContact}
                className="px-6 py-3.5 bg-slate-800/90 hover:bg-slate-700 text-slate-200 font-bold text-sm rounded-xl border border-slate-700 transition flex items-center space-x-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-cyan-400" />
                <span>Contact Academic Advisors</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Impact Milestones Grid */}
      <section className="py-12 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadershipMilestones.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-3xl font-extrabold text-blue-600 block mb-1">
                  {item.number}
                </span>
                <h3 className="text-xs font-bold text-slate-900 mb-1">
                  {item.label}
                </h3>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Mission & Pedagogical Philosophy */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">
                <Compass className="w-3.5 h-3.5" />
                <span>Our Teaching Philosophy</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight font-['Plus_Jakarta_Sans',sans-serif]">
                Bridging the Gap Between Challenging Coursework & Long-Term Academic Confidence
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Modern academic programs move fast. Between heavy credit loads, laboratory reports, and complex problem sets, students often get stuck on foundational concepts without access to individualized guidance.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                At Online Tutors Assist, we believe that every student is capable of mastering difficult subjects when paired with a patient, knowledgeable mentor. We focus on building deep conceptual intuition, systematic problem-solving frameworks, and independent study skills that last throughout your academic journey.
              </p>

              <div className="pt-4 grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-900 text-xs block">
                    100% Human Educators
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5 block">
                    Real PhD & Master's faculty leading live, engaging discussions.
                  </span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-900 text-xs block">
                    Interactive Whiteboards
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5 block">
                    Real-time collaborative derivations and saved class notes.
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    Accredited Curriculum Alignment
                  </h3>
                  <span className="text-xs text-slate-400">US, Canadian & Global Higher Education</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Our educators are well-versed in standard university curricula across STEM, Business, Healthcare, Humanities, and Social Sciences. We tailor our tutoring to match your specific syllabus, textbook edition, and instructor rubrics.
              </p>

              <div className="space-y-2.5 border-t border-slate-800 pt-5 text-xs text-slate-300">
                <div className="flex items-center justify-between">
                  <span>Undergraduate & Graduate Tracks:</span>
                  <span className="font-semibold text-emerald-400">100% Syllabi Aligned</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Major Canadian & US Universities:</span>
                  <span className="font-semibold text-emerald-400">Full Coverage</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Standardized Pre-Health & Test Prep:</span>
                  <span className="font-semibold text-emerald-400">High-Yield Review</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. 4-Stage Faculty Vetting Process */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Rigorous Educator Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 font-['Plus_Jakarta_Sans',sans-serif]">
              Our 4-Stage Tutor Vetting Process
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              We carefully evaluate every educator to ensure you learn from patient, verified, and passionate subject specialists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vettingSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
                        Phase {step.step}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center space-x-1.5 text-[11px] font-bold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Milestone</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. Core Platform Guarantees */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/20 px-3 py-1 rounded-full border border-blue-400/30">
              Student Commitments
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3 font-['Plus_Jakarta_Sans',sans-serif]">
              Our Guiding Commitments to Every Student
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Designed around privacy, transparent pricing, and genuine learning breakthroughs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {corePillars.map((g, idx) => {
              const Icon = g.icon;
              return (
                <div key={idx} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-blue-500/40 transition">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-2">
                    {g.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {g.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 6. Bottom CTA */}
      <section className="py-16 bg-blue-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Ready to Connect With an Experienced Subject Specialist?
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto leading-relaxed">
            Get matched with qualified educators ready to help you navigate coursework, problem sets, and upcoming exams.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenFindTutor}
              className="px-6 py-3 bg-white text-blue-900 font-bold text-xs rounded-xl shadow-lg hover:bg-slate-50 transition cursor-pointer"
            >
              Find Your Tutor →
            </button>
            <button
              onClick={onOpenContact}
              className="px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl border border-blue-400/40 transition cursor-pointer"
            >
              Contact Support Team
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
