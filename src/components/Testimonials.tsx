"use client";

import { useState } from "react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "张经理",
      company: "万达商业广场",
      content: "工业攀爬服务团队非常专业，他们为我们的商业广场进行了高空窗户清洁，工作效率高，质量非常好，而且安全措施到位，让我们非常放心。",
      rating: 5,
      avatar: "张",
    },
    {
      name: "李总监",
      company: "华润大厦",
      content: "合作多年，他们的服务一直保持高水准。无论是日常维护还是紧急抢修，都能快速响应，专业可靠。强烈推荐给需要高空作业服务的企业。",
      rating: 5,
      avatar: "李",
    },
    {
      name: "王主任",
      company: "市政府办公楼",
      content: "作为政府办公楼的管理方，我们对服务商的要求非常严格。工业攀爬服务团队凭借专业的技术和严谨的态度，赢得了我们的信任和好评。",
      rating: 5,
      avatar: "王",
    },
    {
      name: "陈经理",
      company: "阳光花园小区",
      content: "小区外墙清洗项目，他们做得非常出色。不仅清洁效果好，而且对居民的影响降到了最低。价格合理，服务周到，是值得信赖的合作伙伴。",
      rating: 5,
      avatar: "陈",
    },
    {
      name: "刘总",
      company: "科技园区",
      content: "园区内多栋建筑的外墙维护都交给他们，每次都能按时保质完成。团队专业、敬业，安全意识强，是我们可以长期合作的优秀服务商。",
      rating: 5,
      avatar: "刘",
    },
    {
      name: "赵主管",
      company: "购物中心",
      content: "商场的外墙广告牌安装和维护都由他们负责，高空作业经验丰富，技术娴熟。遇到恶劣天气也能灵活调整方案，确保作业安全。",
      rating: 5,
      avatar: "赵",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(testimonials.length / 3));
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.ceil(testimonials.length / 3)) % Math.ceil(testimonials.length / 3));
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            客户评价
          </h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            听听我们的客户怎么说
          </p>
        </div>

        <div className="relative">
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.slice(currentIndex * 3, currentIndex * 3 + 3).map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold text-xl">
                    {testimonial.avatar}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.company}</p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                
                <p className="text-gray-600 leading-relaxed italic">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
              </div>
            ))}
          </div>

          {testimonials.length > 3 && (
            <div className="flex justify-center mt-8 space-x-4">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-50 transition-colors duration-300"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-50 transition-colors duration-300"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
