import { Link } from "react-router";
import { Sprout, Clock, DollarSign, CheckCircle, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export function GardenMaintenance() {
  const content = [
    "Water restrictions and the watering requirements of indigenous and exotic plants",
    "Pruning and propagation of plants",
    "Planting techniques for different plant types",
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <Link to="/six-week-courses" className="text-teal-700 hover:text-teal-800 mb-6 inline-flex items-center gap-2">
        ← Back to 6-Week Courses
      </Link>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Course Image */}
        <div className="relative h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl lg:sticky lg:top-24">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1765822019705-e13a02ea9bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJkZW4lMjBtYWludGVuYW5jZSUyMHBydW5pbmd8ZW58MXx8fHwxNzc2MjQ0NTQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Garden Maintenance and Pruning"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <div className="bg-teal-600 text-white px-4 py-2 rounded-lg inline-flex items-center gap-2">
              <Sprout className="size-5" />
              <span className="font-semibold">6-Week Course</span>
            </div>
          </div>
        </div>

        {/* Course Details */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Garden Maintenance
          </h1>
          
          <p className="text-xl text-slate-600 mb-6">
            To provide basic knowledge of watering, pruning and planting in a domestic garden
          </p>

          {/* Course Info */}
          <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="bg-teal-100 p-3 rounded-lg">
                <Clock className="size-6 text-teal-700" />
              </div>
              <div>
                <div className="text-sm text-slate-600">Duration</div>
                <div className="font-semibold text-slate-800">6 Weeks</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-teal-100 p-3 rounded-lg">
                <DollarSign className="size-6 text-teal-700" />
              </div>
              <div>
                <div className="text-sm text-slate-600">Price</div>
                <div className="font-semibold text-slate-800 text-xl">R750</div>
              </div>
            </div>
          </div>

          {/* Course Content */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">What You'll Learn</h2>
            <div className="space-y-3">
              {content.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-teal-50 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-slate-800 mb-3">Course Benefits</h2>
            <ul className="space-y-2 text-slate-700">
              <li className="flex items-start gap-2">
                <span className="text-teal-600 font-bold">•</span>
                <span>Become a skilled gardener with in-demand expertise</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-600 font-bold">•</span>
                <span>Learn proper plant care and maintenance techniques</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-600 font-bold">•</span>
                <span>Understand water-wise gardening practices</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-600 font-bold">•</span>
                <span>Enhance your value as a domestic gardener</span>
              </li>
            </ul>
          </div>

          {/* Call to Action */}
          <div className="flex flex-wrap gap-4">
            <Link
              to="/calculate-fees"
              className="bg-teal-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-teal-800 transition-colors inline-flex items-center gap-2"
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