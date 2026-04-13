"use client";

import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    content:
      "高空先锋团队非常专业，他们清洁了我们写字楼的全部玻璃幕墙，工作高效且细致。最重要的是他们的安全措施做得非常到位，让我们很放心。",
    author: "张经理",
    position: "某写字楼物业管理",
    rating: 5,
    avatar: "张",
  },
  {
    content:
      "我们商场的广告牌安装一直是高空先锋负责的，他们响应速度快，施工质量高，而且每次都会做好现场保护，非常专业可靠。",
    author: "李总",
    position: "某购物中心运营总监",
    rating: 5,
    avatar: "李",
  },
  {
    content:
      "合作三年了，高空先锋帮我们完成了多次外墙维修和防水工程。他们的技师经验丰富，能够处理各种复杂情况，强烈推荐！",
    author: "王主任",
    position: "某酒店工程部经理",
    rating: 5,
    avatar: "王",
  },
  {
    content:
      "小区高层窗户清洁一直是个难题，高空先锋解决了我们的困扰。价格合理，服务周到，业主们都很满意。",
    author: "陈经理",
    position: "某小区业委会主任",
    rating: 5,
    avatar: "陈",
  },
  {
    content:
      "作为工厂负责人，我对高空作业的安全要求很高。高空先锋的安全管理体系非常完善，每次作业都有详细的安全方案，合作很愉快。",
    author: "刘厂长",
    position: "某制造工厂负责人",
    rating: 5,
    avatar: "刘",
  },
  {
    content:
      "我们酒店的玻璃穹顶清洁一直是高空先锋负责的，他们不仅技术好，服务态度也很棒。每次都会提前沟通，按时完成作业。",
    author: "赵总监",
    position: "某五星级酒店总经理",
    rating: 5,
    avatar: "赵",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-secondary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/10 text-primary-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span>客户评价</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            听听客户怎么说
          </h2>
          <p className="text-gray-400 text-lg">
            我们以客户的满意为最高追求，感谢每一位客户的信任与支持。
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="w-8 h-8 text-primary-500/50" />
              </div>

              {/* Rating */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-yellow-500 fill-yellow-500"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-300 leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-3 pt-4 border-t border-white/10">
                <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold">
                    {testimonial.author}
                  </p>
                  <p className="text-gray-400 text-sm">
                    {testimonial.position}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 pt-16 border-t border-white/10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl lg:text-5xl font-bold text-white mb-2">
                98%
              </p>
              <p className="text-gray-400">客户满意度</p>
            </div>
            <div>
              <p className="text-4xl lg:text-5xl font-bold text-white mb-2">
                1000+
              </p>
              <p className="text-gray-400">服务客户</p>
            </div>
            <div>
              <p className="text-4xl lg:text-5xl font-bold text-white mb-2">
                85%
              </p>
              <p className="text-gray-400">回头客比例</p>
            </div>
            <div>
              <p className="text-4xl lg:text-5xl font-bold text-white mb-2">
                4.9
              </p>
              <p className="text-gray-400">平均评分</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
