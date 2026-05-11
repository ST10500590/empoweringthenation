import { Link } from "react-router";
import { Scissors, Clock, DollarSign, CheckCircle, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export function Sewing() {
  const content = [
    "Types of sewing stitches",
    "Threading a sewing machine",
    "Sewing buttons, zips, hems and seams",
    "Alterations",
    "Designing and sewing new garments",
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <Link to="/six-month-courses" className="text-emerald-700 hover:text-emerald-800 mb-6 inline-flex items-center gap-2">
        ← Back to 6-Month Courses
      </Link>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Course Image */}
        <div className="relative h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl lg:sticky lg:top-24">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1771315938116-cd51af9489fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBtYWNoaW5lJTIwdGFpbG9yaW5nfGVufDF8fHx8MTc3NjI0NDU0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Sewing and Tailoring"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <div className="bg-emerald-600 text-white px-4 py-2 rounded-lg inline-flex items-center gap-2">
              <Scissors className="size-5" />
              <span className="font-semibold">6-Month Course</span>
            </div>
          </div>
        </div>

        {/* Course Details */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Sewing
          </h1>
          
          <p className="text-xl text-slate-600 mb-6">
            To provide alterations and new garment tailoring services
          </p>

          {/* Course Info */}
          <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-100 p-3 rounded-lg">
                <Clock className="size-6 text-emerald-700" />
              </div>
              <div>
                <div className="text-sm text-slate-600">Duration</div>
                <div className="font-semibold text-slate-800">6 Months (12 weeks)</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-emerald-100 p-3 rounded-lg">
                <DollarSign className="size-6 text-emerald-700" />
              </div>
              <div>
                <div className="text-sm text-slate-600">Price</div>
                <div className="font-semibold text-slate-800 text-xl">R1,500</div>
              </div>
            </div>
          </div>

          {/* Course Content */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">What You'll Learn</h2>
            <div className="space-y-3">
              {content.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-emerald-50 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-slate-800 mb-3">Course Benefits</h2>
            <ul className="space-y-2 text-slate-700">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span>Master essential tailoring and alteration techniques</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span>Start your own tailoring business or work for established brands</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span>Learn to design and create custom garments</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span>Hands-on training with professional equipment</span>
              </li>
            </ul>
          </div>

          {/* Call to Action */}
          <div className="flex flex-wrap gap-4">
            <Link
              to="/calculate-fees"
              className="bg-emerald-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-800 transition-colors inline-flex items-center gap-2"
            >
              Enroll in This Course
              <ArrowRight className="size-5" />
            </Link>
            <Link
              to="/contact"
              className="bg-slate-200 text-slate-800 px-8 py-4 rounded-lg font-semibold hover:bg-slate-300 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}