import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { BookOpen, Clock, Award, Users, TrendingUp, ArrowRight, ChevronRight } from "lucide-react";

export function Home() {
  return (
    <div>
      {/* Hero Section - Mobile Optimized */}
      <section className="bg-gradient-to-br from-emerald-700 via-teal-600 to-emerald-800 text-white px-4 py-8">
        <div className="text-center mb-6">
          <div className="inline-block bg-yellow-400 text-emerald-900 px-4 py-1.5 rounded-full text-xs font-bold mb-4">
            ✨ Empowering Since 2022
          </div>
          <h2 className="text-2xl font-bold mb-3 leading-tight">
            Transform Your Future with<br />Skills Training
          </h2>
          <p className="text-emerald-50 text-sm mb-6">
            Practical skills that open doors to better opportunities and higher earnings
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
            <div className="text-2xl font-bold mb-1">500+</div>
            <div className="text-xs text-emerald-100">Students</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
            <div className="text-2xl font-bold mb-1">7</div>
            <div className="text-xs text-emerald-100">Courses</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
            <div className="text-2xl font-bold mb-1">100%</div>
            <div className="text-xs text-emerald-100">Practical</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
            <div className="text-2xl font-bold mb-1">4 Years</div>
            <div className="text-xs text-emerald-100">Experience</div>
          </div>
        </div>
      </section>

      {/* About Section - Compact */}
      <section className="px-4 py-6 bg-white">
        <h3 className="text-xl font-bold text-slate-800 mb-3">About Us</h3>
        <div className="relative h-48 rounded-xl overflow-hidden shadow-lg mb-4">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1761039808517-3ef249e3b605?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2lsbHMlMjB0cmFpbmluZyUyMGVtcG93ZXJtZW50fGVufDF8fHx8MTc3NjI0NDUzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Skills training"
            className="w-full h-full object-cover"
          />
        </div>
        <p className="text-slate-700 text-sm leading-relaxed mb-3">
          Established in 2022, Empowering the Nation provides skills training for unemployed people, domestic workers, nannies, and gardeners in Johannesburg.
        </p>
        <p className="text-slate-700 text-sm leading-relaxed">
          Hundreds of individuals have been trained through our programs, empowering them to build better futures.
        </p>
      </section>

      {/* Courses - Mobile Cards */}
      <section className="px-4 py-6 bg-slate-50">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Choose Your Path</h3>
        
        {/* 6-Month Courses */}
        <Link
          to="/six-month-courses"
          className="block bg-white rounded-xl shadow-md overflow-hidden mb-4 active:scale-98 transition-transform"
        >
          <div className="h-24 bg-gradient-to-br from-emerald-600 to-teal-500 flex items-center justify-between px-6">
            <div>
              <div className="bg-yellow-400 text-emerald-900 px-2 py-0.5 rounded-full text-xs font-bold inline-block mb-2">
                6 MONTHS
              </div>
              <h4 className="text-white font-bold text-lg">Long Courses</h4>
            </div>
            <BookOpen className="size-12 text-white opacity-80" />
          </div>
          <div className="p-4">
            <p className="text-slate-600 text-sm mb-3">
              Comprehensive 12-week learnerships with in-depth training
            </p>
            <div className="grid grid-cols-2 gap-2 mb-3 text-xs text-slate-700">
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 bg-yellow-500 rounded-full" />
                <span>First Aid</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 bg-yellow-500 rounded-full" />
                <span>Sewing</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 bg-yellow-500 rounded-full" />
                <span>Landscaping</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 bg-yellow-500 rounded-full" />
                <span>Life Skills</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-emerald-700 font-semibold text-sm">View Courses</span>
              <ChevronRight className="size-5 text-emerald-700" />
            </div>
          </div>
        </Link>

        {/* 6-Week Courses */}
        <Link
          to="/six-week-courses"
          className="block bg-white rounded-xl shadow-md overflow-hidden mb-4 active:scale-98 transition-transform"
        >
          <div className="h-24 bg-gradient-to-br from-teal-600 to-cyan-500 flex items-center justify-between px-6">
            <div>
              <div className="bg-yellow-400 text-emerald-900 px-2 py-0.5 rounded-full text-xs font-bold inline-block mb-2">
                6 WEEKS
              </div>
              <h4 className="text-white font-bold text-lg">Short Courses</h4>
            </div>
            <Clock className="size-12 text-white opacity-80" />
          </div>
          <div className="p-4">
            <p className="text-slate-600 text-sm mb-3">
              Quick skill-building for immediate application
            </p>
            <div className="grid grid-cols-2 gap-2 mb-3 text-xs text-slate-700">
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 bg-yellow-500 rounded-full" />
                <span>Child Minding</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 bg-yellow-500 rounded-full" />
                <span>Cooking</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 bg-yellow-500 rounded-full" />
                <span>Garden Maintenance</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-teal-700 font-semibold text-sm">View Courses</span>
              <ChevronRight className="size-5 text-teal-700" />
            </div>
          </div>
        </Link>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-6 bg-gradient-to-br from-emerald-800 to-teal-700 text-white">
        <div className="text-center">
          <Award className="size-12 mx-auto mb-3 opacity-90" />
          <h3 className="text-xl font-bold mb-2">Ready to Start?</h3>
          <p className="text-emerald-100 text-sm mb-5">
            Calculate your fees and discover multi-course discounts
          </p>
          <Link
            to="/calculate-fees"
            className="inline-block bg-yellow-400 text-emerald-900 px-6 py-3 rounded-full font-bold text-sm shadow-lg active:scale-95 transition-transform"
          >
            Calculate Fees Now
          </Link>
        </div>
      </section>
    </div>
  );
}