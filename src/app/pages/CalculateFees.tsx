import { useState } from "react";
import { Link } from "react-router";
import { Calculator, CheckCircle, AlertCircle } from "lucide-react";
import { Checkbox } from "../components/ui/checkbox";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

interface Course {
  id: string;
  name: string;
  fee: number;
  duration: string;
}

const courses: Course[] = [
  { id: "first-aid", name: "First Aid", fee: 1500, duration: "6 months" },
  { id: "sewing", name: "Sewing", fee: 1500, duration: "6 months" },
  { id: "landscaping", name: "Landscaping", fee: 1500, duration: "6 months" },
  { id: "life-skills", name: "Life Skills", fee: 1500, duration: "6 months" },
  { id: "child-minding", name: "Child Minding", fee: 750, duration: "6 weeks" },
  { id: "cooking", name: "Cooking", fee: 750, duration: "6 weeks" },
  { id: "garden-maintenance", name: "Garden Maintenance", fee: 750, duration: "6 weeks" },
];

export function CalculateFees() {
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [showQuote, setShowQuote] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});

  const toggleCourse = (courseId: string) => {
    setSelectedCourses((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId]
    );
    setShowQuote(false);
  };

  const validateForm = () => {
    const newErrors: { name?: string; phone?: string; email?: string } = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[\d\s-()]+$/.test(phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateTotal = () => {
    if (selectedCourses.length === 0) return null;

    // Calculate subtotal
    const subtotal = selectedCourses.reduce((total, courseId) => {
      const course = courses.find((c) => c.id === courseId);
      return total + (course?.fee || 0);
    }, 0);

    // Calculate discount
    let discountPercentage = 0;
    if (selectedCourses.length === 2) discountPercentage = 5;
    else if (selectedCourses.length === 3) discountPercentage = 10;
    else if (selectedCourses.length > 3) discountPercentage = 15;

    const discountAmount = (subtotal * discountPercentage) / 100;
    const afterDiscount = subtotal - discountAmount;

    // Calculate VAT
    const vat = afterDiscount * 0.15;
    const total = afterDiscount + vat;

    return {
      subtotal,
      discountPercentage,
      discountAmount,
      afterDiscount,
      vat,
      total,
    };
  };

  const handleCalculate = () => {
    if (selectedCourses.length === 0) {
      alert("Please select at least one course");
      return;
    }

    if (!validateForm()) {
      return;
    }

    setShowQuote(true);
  };

  const calculation = calculateTotal();

  return (
    <div className="px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          Calculate Total Fees
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Select courses and get an instant quote with multi-course savings!
        </p>
      </div>

      {/* Discount Information */}
      <div className="bg-gradient-to-br from-emerald-700 to-teal-600 rounded-xl p-4 text-white mb-6">
        <h3 className="text-base font-bold mb-3 flex items-center gap-2">
          <span className="bg-yellow-400 text-emerald-900 px-2 py-0.5 rounded-full text-xs">Save More!</span>
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <div className="text-lg font-bold">0%</div>
            <div className="text-emerald-100 text-xs">1 Course</div>
          </div>
          <div className="bg-yellow-400/20 backdrop-blur-sm rounded-lg p-3 border border-yellow-400 text-center">
            <div className="text-lg font-bold text-yellow-300">5%</div>
            <div className="text-yellow-100 text-xs">2 Courses</div>
          </div>
          <div className="bg-yellow-400/20 backdrop-blur-sm rounded-lg p-3 border border-yellow-400 text-center">
            <div className="text-lg font-bold text-yellow-300">10%</div>
            <div className="text-yellow-100 text-xs">3 Courses</div>
          </div>
          <div className="bg-yellow-400/20 backdrop-blur-sm rounded-lg p-3 border border-yellow-400 text-center">
            <div className="text-lg font-bold text-yellow-300">15%</div>
            <div className="text-yellow-100 text-xs">4+ Courses</div>
          </div>
        </div>
      </div>

      {/* Contact Details Form */}
      <div className="bg-white rounded-xl shadow-md p-4 mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-3">Your Details</h3>
        <div className="space-y-3">
          <div>
            <Label htmlFor="name" className="text-xs">Full Name *</Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className={errors.name ? "border-red-500 text-sm" : "text-sm"}
            />
            {errors.name && (
              <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="size-3" />
                {errors.name}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="phone" className="text-xs">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+27 XX XXX XXXX"
              className={errors.phone ? "border-red-500 text-sm" : "text-sm"}
            />
            {errors.phone && (
              <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="size-3" />
                {errors.phone}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="email" className="text-xs">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              className={errors.email ? "border-red-500 text-sm" : "text-sm"}
            />
            {errors.email && (
              <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="size-3" />
                {errors.email}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Course Selection */}
      <div className="bg-white rounded-xl shadow-md p-4 mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-3">
          Select Courses ({selectedCourses.length} selected)
        </h3>
        <div className="space-y-2">
          {courses.map((course) => (
            <div
              key={course.id}
              className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                selectedCourses.includes(course.id)
                  ? "border-emerald-500 bg-emerald-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <Checkbox
                id={course.id}
                checked={selectedCourses.includes(course.id)}
                onCheckedChange={() => toggleCourse(course.id)}
              />
              <Label
                htmlFor={course.id}
                className="flex-1 cursor-pointer flex justify-between items-center"
              >
                <div>
                  <div className="font-semibold text-sm text-slate-800">{course.name}</div>
                  <div className="text-xs text-slate-500">{course.duration}</div>
                </div>
                <div className="font-bold text-emerald-700 text-sm">R{course.fee}</div>
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Calculate Button */}
      <Button
        onClick={handleCalculate}
        className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-6 rounded-xl font-bold text-base mb-4"
        disabled={selectedCourses.length === 0}
      >
        <Calculator className="size-5 mr-2" />
        Calculate Total Fees
      </Button>

      {/* Quote Display */}
      {showQuote && calculation && (
        <div className="bg-white rounded-xl shadow-lg p-4 border-2 border-emerald-500">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b">
            <CheckCircle className="size-6 text-emerald-600" />
            <h3 className="text-lg font-bold text-slate-800">Your Quote</h3>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Subtotal:</span>
              <span className="font-semibold">R{calculation.subtotal.toFixed(2)}</span>
            </div>
            {calculation.discountPercentage > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-emerald-700">
                  Discount ({calculation.discountPercentage}%):
                </span>
                <span className="font-semibold text-emerald-700">
                  -R{calculation.discountAmount.toFixed(2)}
                </span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">After Discount:</span>
              <span className="font-semibold">R{calculation.afterDiscount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">VAT (15%):</span>
              <span className="font-semibold">R{calculation.vat.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-2 border-t-2 border-emerald-500">
              <span className="text-slate-800">Total:</span>
              <span className="text-emerald-700">R{calculation.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-emerald-50 rounded-lg p-3">
            <p className="text-xs text-emerald-800">
              <strong>Quote for:</strong> {name}
            </p>
            <p className="text-xs text-emerald-700">{email} • {phone}</p>
          </div>
        </div>
      )}
    </div>
  );
}