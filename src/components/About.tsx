"use client";

import { CheckCircle, Users, Building, TrendingUp } from "lucide-react";

const highlights = [
  "拥有国家认证的高空作业资质",
  "团队成员均经过严格专业培训",
  "采用国际标准安全装备",
  "完善的保险保障体系",
];

const stats = [
  { icon: Users, value: "50+", label: "专业技师" },
  { icon: Building, value: "1000+", label: "服务客户" },
  { icon: TrendingUp, value: "10+", label: "年行业经验" },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="工业攀爬团队"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/60 to-transparent" />
            </div>

            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-6 rounded-2xl shadow-xl">
              <p className="text-4xl font-bold">10+</p>
              <p className="text-primary-100">年专业经验</p>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-100 rounded-full -z-10" />
            <div className="absolute -bottom-4 right-20 w-16 h-16 bg-secondary-100 rounded-full -z-10" />
          </div>

          {/* Content Side */}
          <div>
            <div className="inline-flex items-center space-x-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span>关于我们</span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-6">
              专业工业攀爬服务团队
              <span className="block text-primary-600 mt-2">安全 · 高效 · 可靠</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              高空先锋成立于2014年，是一家专注于工业攀爬服务的专业团队。我们拥有经验丰富的高空作业技师，配备国际先进的安全装备，为各类商业建筑、住宅小区、工业设施提供专业的高空服务。
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              我们深知高空作业的风险与责任，始终将安全放在首位。每位技师都经过严格的专业培训和考核，持有国家认证的高空作业资格证书。我们采用双重保险机制，确保每一次作业都万无一失。
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-50 rounded-xl mb-3">
                    <stat.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <p className="text-2xl lg:text-3xl font-bold text-secondary-900">
                    {stat.value}
                  </p>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
