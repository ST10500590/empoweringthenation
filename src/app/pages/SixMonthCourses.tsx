import { Link } from "react-router";
import { Heart, Scissors, Trees, Lightbulb, ArrowRight, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import Slider from "react-slick";
import { useRef } from "react";

const courses = [
  {
    id: "first-aid",
    title: "First Aid",
    icon: Heart,
    description: "Provide first aid awareness and basic life support",
    fee: 1500,
    duration: "6 months (12 weeks)",
    image: "https://images.unsplash.com/photo-1622115585848-1d5b6e8af4e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJzdCUyMGFpZCUyMHRyYWluaW5nfGVufDF8fHx8MTc3NjI0NDUzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    path: "/courses/first-aid",
  },
  {
    id: "sewing",
    title: "Sewing",
    icon: Scissors,
    description: "Provide alterations and new garment tailoring services",
    fee: 1500,
    duration: "6 months (12 weeks)",
    image: "https://images.unsplash.com/photo-1771315938116-cd51af9489fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBtYWNoaW5lJTIwdGFpbG9yaW5nfGVufDF8fHx8MTc3NjI0NDU0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    path: "/courses/sewing",
  },
  {
    id: "landscaping",
    title: "Landscaping",
    icon: Trees,
    description: "Provide landscaping services for new and established gardens",
    fee: 1500,
    duration: "6 months (12 weeks)",
    image: "https://images.unsplash.com/photo-1673339229123-6e1b2d5622a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kc2NhcGluZyUyMGdhcmRlbiUyMGRlc2lnbnxlbnwxfHx8fDE3NzYyNDQ1NDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    path: "/courses/landscaping",
  },
  {
    id: "life-skills",
    title: "Life Skills",
    icon: Lightbulb,
    description: "Provide skills to navigate basic life necessities",
    fee: 1500,
    duration: "6 months (12 weeks)",
    image: "https://images.unsplash.com/photo-1665389666583-0ba353921132?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWZlJTIwc2tpbGxzJTIwZWR1Y2F0aW9ufGVufDF8fHx8MTc3NjI0NDU0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    path: "/courses/life-skills",
  },
];

export function SixMonthCourses() {
  const sliderRef = useRef<Slider>(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    adaptiveHeight: true,
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col">
      {/* Header */}
      <div className="px-4 py-4 bg-white border-b">
        <h2 className="text-xl font-bold text-slate-800 mb-1">
          6-Month Courses
        </h2>
        <p className="text-xs text-slate-600">
          Swipe to browse • {courses.length} courses available
        </p>
      </div>

      {/* Course Carousel */}
      <div className="flex-1 relative bg-slate-50 px-4 py-6">
        <Slider ref={sliderRef} {...settings} className="h-full">
          {courses.map((course) => {
            const Icon = course.icon;
            return (
              <div key={course.id} className="px-2">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-[calc(100vh-280px)] flex flex-col">
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl">
                          <Icon className="size-8 text-emerald-700" />
                        </div>
                        <h3 className="text-2xl font-bold text-white">{course.title}</h3>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 p-6 flex flex-col">
                    <p className="text-slate-700 text-base mb-6 leading-relaxed">
                      {course.description}
                    </p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 bg-emerald-50 rounded-lg p-3">
                        <Clock className="size-5 text-emerald-700" />
                        <div>
                          <p className="text-xs text-slate-600">Duration</p>
                          <p className="font-semibold text-slate-800">{course.duration}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 bg-emerald-50 rounded-lg p-3">
                        <span className="text-2xl">💰</span>
                        <div>
                          <p className="text-xs text-slate-600">Course Fee</p>
                          <p className="font-bold text-emerald-700 text-xl">R{course.fee}</p>
                        </div>
                      </div>
                    </div>

                    <Link
                      to={course.path}
                      className="mt-auto w-full bg-emerald-700 text-white text-center px-6 py-4 rounded-xl font-bold text-base active:scale-95 transition-transform flex items-center justify-center gap-2"
                    >
                      View Full Details
                      <ArrowRight className="size-5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>

        {/* Custom Navigation Arrows */}
        <button
          onClick={() => sliderRef.current?.slickPrev()}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm text-emerald-700 rounded-full p-3 shadow-lg active:scale-95 transition-transform"
          aria-label="Previous course"
        >
          <ChevronLeft className="size-6" />
        </button>
        <button
          onClick={() => sliderRef.current?.slickNext()}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm text-emerald-700 rounded-full p-3 shadow-lg active:scale-95 transition-transform"
          aria-label="Next course"
        >
          <ChevronRight className="size-6" />
        </button>
      </div>

      {/* Bottom CTA */}
      <div className="px-4 py-3 bg-gradient-to-r from-emerald-700 to-teal-600">
        <Link
          to="/calculate-fees"
          className="block w-full bg-yellow-400 text-emerald-900 text-center px-4 py-3 rounded-full font-bold text-sm active:scale-95 transition-transform"
        >
          Calculate Fees & Save More
        </Link>
      </div>
    </div>
  );
}