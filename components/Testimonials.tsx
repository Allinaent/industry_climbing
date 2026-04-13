import Image from 'next/image';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: '王经理',
      company: '上海中心大厦物业部',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20asian%20business%20man%20portrait%20middle%20aged%20office%20manager&image_size=square',
      content: '与巅峰团队合作已有5年时间，他们的专业性和安全意识让我们非常放心。每次作业都按时完成，质量超出预期。',
      rating: 5
    },
    {
      name: '李总',
      company: '万达商业管理集团',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20asian%20business%20woman%20portrait%20corporate%20executive&image_size=square',
      content: '全国12个万达广场的外墙清洁服务全部交由他们负责，标准统一，服务响应迅速。强烈推荐！',
      rating: 5
    },
    {
      name: '张工程师',
      company: '华能新能源股份有限公司',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=asian%20engineer%20portrait%20technical%20professional%20wind%20energy&image_size=square',
      content: '风电塔筒的维护工作要求很高，他们团队的技术水平和安全管理令人印象深刻。合作非常愉快！',
      rating: 5
    },
  ];

  return (
    <section id="testimonials" className="section-padding bg-secondary-50">
      <div className="container-custom">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-600">
            客户评价
          </span>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            听听客户怎么说
          </h2>
          <p className="mt-4 text-lg text-secondary-600">
            超过1000家企业客户的信赖之选
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative rounded-2xl bg-white p-8 shadow-md"
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-primary-100" />
              
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="mt-4 text-secondary-600">
                "{testimonial.content}"
              </p>

              <div className="mt-6 flex items-center gap-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <div className="font-semibold text-secondary-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-secondary-500">
                    {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-8">
          {['上海中心', '万达集团', '华能集团', '万科地产', '恒大集团'].map((brand, index) => (
            <div
              key={index}
              className="text-xl font-bold text-secondary-300 transition-colors hover:text-secondary-500"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
