"use client";

import {
  Shield,
  CheckCircle,
  HardHat,
  ClipboardCheck,
  GraduationCap,
  FileCheck,
  AlertTriangle,
  HeartPulse,
} from "lucide-react";

const safetyMeasures = [
  {
    icon: HardHat,
    title: "专业安全装备",
    description:
      "采用国际认证的攀爬装备，包括安全带、绳索、头盔、防滑鞋等，所有装备定期检测更换。",
  },
  {
    icon: GraduationCap,
    title: "严格培训体系",
    description:
      "每位技师必须完成200小时以上的专业培训，通过理论和实操考核后方可上岗作业。",
  },
  {
    icon: ClipboardCheck,
    title: "作业前安全检查",
    description:
      "每次作业前进行详细的安全评估，检查装备状态、天气条件、作业环境等风险因素。",
  },
  {
    icon: HeartPulse,
    title: "定期健康体检",
    description:
      "技师每年进行全面的身体健康检查，确保身体状况符合高空作业要求。",
  },
];

const certifications = [
  "国家高空作业操作证书",
  "特种作业人员安全培训合格证",
  "ISO 45001 职业健康安全管理体系认证",
  "建筑施工安全生产许可证",
];

const insuranceItems = [
  "作业人员人身意外险",
  "第三方责任险",
  "工程质量保险",
  "设备损坏保险",
];

export default function Safety() {
  return (
    <section id="safety" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            <span>安全保障</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-6">
            安全第一，预防为主
          </h2>
          <p className="text-gray-600 text-lg">
            安全是我们工作的首要原则。我们建立了完善的安全管理体系，从人员培训、装备检测到作业规范，全方位保障每一次作业的安全。
          </p>
        </div>

        {/* Safety Record Banner */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 lg:p-12 mb-16 text-white">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                <Shield className="w-10 h-10" />
              </div>
              <div>
                <p className="text-5xl lg:text-6xl font-bold mb-2">0</p>
                <p className="text-green-100 text-lg">安全事故记录</p>
              </div>
            </div>
            <div className="lg:text-right">
              <p className="text-xl font-semibold mb-2">十年安全运营</p>
              <p className="text-green-100">
                累计完成超过 10,000 次高空作业，保持零事故记录
              </p>
            </div>
          </div>
        </div>

        {/* Safety Measures Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {safetyMeasures.map((measure, index) => (
            <div
              key={index}
              className="bg-secondary-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <measure.icon className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-secondary-900 mb-2">
                {measure.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {measure.description}
              </p>
            </div>
          ))}
        </div>

        {/* Certifications & Insurance */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Certifications */}
          <div className="bg-primary-50 rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <FileCheck className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-secondary-900">
                资质认证
              </h3>
            </div>
            <ul className="space-y-4">
              {certifications.map((cert, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Insurance */}
          <div className="bg-orange-50 rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-secondary-900">
                保险保障
              </h3>
            </div>
            <p className="text-gray-600 mb-4">
              我们为每一次作业购买全面的保险，让您无后顾之忧：
            </p>
            <ul className="space-y-4">
              {insuranceItems.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
