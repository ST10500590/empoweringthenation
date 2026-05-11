import { Link } from "react-router";
import { Baby, ChefHat, Sprout, ArrowRight, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import Slider from "react-slick";
import { useRef } from "react";

const courses = [
  {
    id: "child-minding",
    title: "Child Minding",
    icon: Baby,
    description: "Provide basic child and baby care",
    fee: 750,
    duration: "6 weeks",
    image: "https://images.unsplash.com/photo-1584439334138-c7c2c9757020?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZGNhcmUlMjBjaGlsZCUyMG1pbmRpbmd8ZW58MXx8fHwxNzc2MjQ0NTQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    path: "/courses/child-minding",
  },
  {
    id: "cooking",
    title: "Cooking",
    icon: ChefHat,
    description: "Prepare and cook nutritious family meals",
    fee: 750,
    duration: "6 weeks",
    image: "https://images.unsplash.com/photo-1722169474560-fa64674f17c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwbnV0cml0aW91cyUyMG1lYWxzfGVufDF8fHx8MTc3NjI0NDU0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    path: "/courses/cooking",
  },
  {
    id: "garden-maintenance",
    title: "Garden Maintenance",
    icon: Sprout,
    description: "Basic knowledge of watering, pruning and planting",
    fee: 750,
    duration: "6 weeks",
    image: "https://images.unsplash.com/photo-1765822019705-e13a02ea9bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJkZW4lMjBtYWludGVuYW5jZSUyMHBydW5pbmd8ZW58MXx8fHwxNzc2MjQ0NTQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    path: "/courses/garden-maintenance",
  },
];

export function SixWeekCourses() {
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
          6-Week Short Courses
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
                          <Icon className="size-8 text-teal-700" />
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
                      <div className="flex items-center gap-3 bg-teal-50 rounded-lg p-3">
                        <Clock className="size-5 text-teal-700" />
                        <div>
                          <p className="text-xs text-slate-600">Duration</p>
                          <p className="font-semibold text-slate-800">{course.duration}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 bg-teal-50 rounded-lg p-3">
                        <span className="text-2xl">💰</span>
                        <div>
                          <p className="text-xs text-slate-600">Course Fee</p>
                          <p className="font-bold text-teal-700 text-xl">R{course.fee}</p>
                        </div>
                      </div>
                    </div>

                    <Link
                      to={course.path}
                      className="mt-auto w-full bg-teal-700 text-white text-center px-6 py-4 rounded-xl font-bold text-base active:scale-95 transition-transform flex items-center justify-center gap-2"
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
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm text-teal-700 rounded-full p-3 shadow-lg active:scale-95 transition-transform"
          aria-label="Previous course"
        >
          <ChevronLeft className="size-6" />
        </button>
        <button
          onClick={() => sliderRef.current?.slickNext()}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm text-teal-700 rounded-full p-3 shadow-lg active:scale-95 transition-transform"
          aria-label="Next course"
        >
          <ChevronRight className="size-6" />
        </button>
      </div>

      {/* Bottom CTA */}
      <div className="px-4 py-3 bg-gradient-to-r from-teal-700 to-cyan-600">
        <Link
          to="/calculate-fees"
          className="block w-full bg-yellow-400 text-teal-900 text-center px-4 py-3 rounded-full font-bold text-sm active:scale-95 transition-transform"
        >
          Calculate Fees & Save More
        </Link>
      </div>
    </div>
  );
}