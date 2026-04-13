"use client";

import {
  Sparkles,
  Building2,
  Paintbrush,
  Wrench,
  Camera,
  TreePine,
} from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "高空窗户清洁",
    description:
      "专业高空窗户清洁服务，适用于写字楼、商场、住宅等各类建筑。采用环保清洁剂，确保玻璃洁净透亮。",
    features: ["内外玻璃清洁", "窗框轨道清理", "高空安全作业", "定期维护服务"],
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    icon: Building2,
    title: "建筑外墙维护",
    description:
      "提供建筑外墙检查、清洗、修补等全方位维护服务，延长建筑使用寿命，保持建筑外观美观。",
    features: ["外墙清洗", "裂缝修补", "防水处理", "幕墙维护"],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    icon: Paintbrush,
    title: "高空粉刷涂装",
    description:
      "专业高空粉刷和涂装服务，包括建筑外立面翻新、广告牌安装、钢结构涂装等项目。",
    features: ["外立面翻新", "钢结构涂装", "广告牌安装", "防腐处理"],
    image:
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    icon: Wrench,
    title: "设备安装维修",
    description:
      "高空设备安装与维修服务，包括空调外机、通风设备、照明设施、通信设备等的安装与维护。",
    features: ["空调安装", "设备检修", "管道维护", "电气安装"],
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    icon: Camera,
    title: "高空检测勘察",
    description:
      "利用专业设备对建筑高空部位进行检测勘察，包括建筑结构检测、幕墙安全检测、屋顶检查等。",
    features: ["结构检测", "幕墙检查", "屋顶勘察", "病害诊断"],
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    icon: TreePine,
    title: "高空绿化养护",
    description:
      "建筑立体绿化、屋顶花园的高空养护服务，包括植物修剪、灌溉系统维护、绿化设施清洁等。",
    features: ["植物修剪", "绿化清洁", "灌溉维护", "景观养护"],
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span>服务项目</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-6">
            专业高空作业服务
          </h2>
          <p className="text-gray-600 text-lg">
            我们提供全方位的工业攀爬服务，满足各类高空作业需求。无论项目大小，我们都以同样的专业态度对待。
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-secondary-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center space-x-2 text-sm text-gray-500"
                    >
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-500 mb-4">需要定制化服务方案？</p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors"
          >
            <span>联系我们获取专属方案</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
